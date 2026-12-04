#!/usr/bin/env node
// getwise: the GETWISE.ME design studio from a terminal or a coding agent.
// The studio's own AI makes carousels, presentations and designs of sites and apps paid with your GETWISE.ME tokens or plan;
// this tool signs you in through the browser, sends the request, follows it and opens the result.
// Node.js 18+, no dependencies. Run `node getwise.mjs help`.

import { createHash, randomBytes } from 'node:crypto'
import { spawn } from 'node:child_process'
import { chmodSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { homedir } from 'node:os'
import { join } from 'node:path'

const SITE = (process.env.GETWISE_URL || 'https://getwise.me').replace(/\/+$/, '')
const HOME = join(homedir(), '.getwise')
const CREDENTIALS = join(HOME, process.env.GETWISE_URL ? `credentials-${new URL(SITE).host.replace(/[^a-z0-9.-]/gi, '_')}.json` : 'credentials.json')
const CALLBACK_PATH = '/callback'
const POLL_MS = 3000
const LOGIN_TIMEOUT_MS = 5 * 60 * 1000

const HELP = `getwise: carousels, presentations and designs of sites and apps, made by the GETWISE.ME studio AI.

  getwise login                         sign in through the browser (once)
  getwise whoami                        who is signed in
  getwise logout                        forget the sign-in on this computer

  getwise create carousel "<prompt>"    a carousel for social media
        [--count 7] [--format portrait|square] [--tone business|inspiring|simple|academic|selling]
  getwise create deck "<prompt>"        a presentation with speaker notes
        [--count 10] [--tone …]
  getwise create design "<prompt>"      screens of a site or an app, in variants
        [--device desktop|laptop|tablet|mobile|email|post|story|banner] [--variants 2] [--project <id>]
     common: [--title "…"] [--style <id>] [--language ru|en] [--source <file>] [--no-open] [--no-wait] [--json]

  getwise edit <project_id> <number> "<what to change>"   change one card, slide or screen
  getwise status <job_id>               where a job is
  getwise list [--kind carousel|deck|design]              your recent projects
  getwise styles                        your saved styles (ids for --style)
  getwise open <project_id>             open a project in the browser

Everything is paid with your GETWISE.ME tokens or plan, as in the studio on the site.
No subscription is needed: top up tokens at ${SITE}/plans`

// ---------- Small things.

function parseArgs(argv) {
  const positional = []
  const flags = {}
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg.startsWith('--')) {
      const [key, inline] = arg.slice(2).split('=', 2)
      if (inline !== undefined) flags[key] = inline
      else if (argv[i + 1] !== undefined && !argv[i + 1].startsWith('--')) flags[key] = argv[++i]
      else flags[key] = true
    } else positional.push(arg)
  }
  return { positional, flags }
}

const base64url = (buffer) => buffer.toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_')

function fail(message, code = 1) {
  console.error(`getwise: ${message}`)
  process.exit(code)
}

function openBrowser(url) {
  if (process.env.GETWISE_NO_BROWSER) return
  const [command, args] =
    process.platform === 'win32' ? ['cmd', ['/c', 'start', '""', url.replace(/&/g, '^&')]] : process.platform === 'darwin' ? ['open', [url]] : ['xdg-open', [url]]
  try {
    const child = spawn(command, args, { stdio: 'ignore', detached: true, windowsHide: true })
    child.on('error', () => {})
    child.unref()
  } catch {
    // No browser here: the link is printed anyway.
  }
}

function readCredentials() {
  try {
    return JSON.parse(readFileSync(CREDENTIALS, 'utf8'))
  } catch {
    return null
  }
}

function saveCredentials(value) {
  mkdirSync(HOME, { recursive: true })
  writeFileSync(CREDENTIALS, JSON.stringify(value, null, 2))
  try {
    chmodSync(CREDENTIALS, 0o600)
  } catch {
    // Windows keeps it in the user's own folder.
  }
}

// ---------- Signing in: OAuth with PKCE, answered on this computer.

async function register(redirect) {
  const response = await fetch(`${SITE}/api/oauth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ client_name: 'GETWISE CLI', redirect_uris: [redirect], token_endpoint_auth_method: 'none' }),
  })
  if (!response.ok) fail(`could not register with ${SITE} (${response.status})`)
  return (await response.json()).client_id
}

async function login() {
  const verifier = base64url(randomBytes(48))
  const challenge = base64url(createHash('sha256').update(verifier).digest())
  const state = base64url(randomBytes(16))
  const server = createServer()
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const redirect = `http://127.0.0.1:${server.address().port}${CALLBACK_PATH}`
  const saved = readCredentials()
  // One registration serves every sign-in: the port may change, the address is the same.
  const clientId = saved?.client_id ?? (await register(`http://127.0.0.1${CALLBACK_PATH}`))
  const authorize = `${SITE}/api/oauth/authorize?${new URLSearchParams({
    response_type: 'code',
    client_id: clientId,
    redirect_uri: redirect,
    state,
    code_challenge: challenge,
    code_challenge_method: 'S256',
    scope: 'studio',
    resource: `${SITE}/api/mcp`,
  })}`

  console.log('Opening the browser to sign in to GETWISE.ME…')
  console.log(`If it does not open, go to:\n${authorize}\n`)
  openBrowser(authorize)

  const code = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('sign-in timed out')), LOGIN_TIMEOUT_MS)
    server.on('request', (request, response) => {
      const url = new URL(request.url, redirect)
      if (url.pathname !== CALLBACK_PATH) {
        response.writeHead(404).end()
        return
      }
      const page = (text) =>
        `<!DOCTYPE html><meta charset="utf-8"><title>GETWISE.ME</title><body style="font:16px system-ui;display:grid;place-items:center;height:90vh;margin:0;background:#111;color:#eee"><p>${text}</p></body>`
      if (url.searchParams.get('state') !== state) {
        response.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' }).end(page('This answer is not for this sign-in.'))
        return
      }
      clearTimeout(timer)
      if (url.searchParams.get('error')) {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(page('Access was not granted. You can close this tab.'))
        reject(new Error('access was not granted'))
        return
      }
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(page('Signed in. You can close this tab and go back.'))
      resolve(url.searchParams.get('code'))
    })
  }).finally(() => server.close())

  const tokens = await tokenRequest({ grant_type: 'authorization_code', code, client_id: clientId, redirect_uri: redirect, code_verifier: verifier })
  saveCredentials({ client_id: clientId, ...tokens, expires_at: Date.now() + (tokens.expires_in - 60) * 1000 })
  const me = await api('GET', '/api/connect/me')
  console.log(`Signed in as ${me.name} <${me.email}>.`)
}

async function tokenRequest(form) {
  const response = await fetch(`${SITE}/api/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(form),
  })
  const body = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(body.error_description || body.error || `token ${response.status}`)
  return body
}

async function accessToken() {
  let saved = readCredentials()
  if (!saved?.access_token) {
    await login()
    saved = readCredentials()
  }
  if (Date.now() < saved.expires_at) return saved.access_token
  try {
    const tokens = await tokenRequest({ grant_type: 'refresh_token', refresh_token: saved.refresh_token, client_id: saved.client_id })
    saveCredentials({ ...saved, ...tokens, expires_at: Date.now() + (tokens.expires_in - 60) * 1000 })
    return tokens.access_token
  } catch {
    console.log('The sign-in has expired.')
    await login()
    return readCredentials().access_token
  }
}

async function api(method, path, body) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const token = await accessToken()
    const response = await fetch(`${SITE}${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    })
    if (response.status === 401 && attempt === 0) {
      // The key was ended elsewhere: sign in again once.
      const saved = readCredentials()
      if (saved) saveCredentials({ client_id: saved.client_id })
      continue
    }
    const answer = await response.json().catch(() => ({}))
    if (!response.ok) {
      const error = new Error(answer.error || answer.code || `HTTP ${response.status}`)
      error.code = answer.code
      throw error
    }
    return answer
  }
  fail('could not sign in')
}

// ---------- Making things.

const STAGES = { starting: 'starting', plan: 'planning', slides: 'drawing slides', caption: 'writing the caption', notes: 'writing speaker notes', screens: 'drawing screens', change: 'changing the page', done: 'done' }

async function follow(job, flags) {
  if (!flags['no-open'] && job.url) openBrowser(job.url)
  console.log(`Project: ${job.url}`)
  if (flags['no-wait']) return job
  let last = ''
  for (;;) {
    const line = `${STAGES[job.stage] ?? job.stage}${job.total ? ` ${job.done}/${job.total}` : ''}`
    if (line !== last && job.status === 'running') {
      console.log(`… ${line}`)
      last = line
    }
    if (job.status !== 'running') break
    await new Promise((resolve) => setTimeout(resolve, POLL_MS))
    job = await api('GET', `/api/connect/jobs/${job.job_id}`)
  }
  if (job.status === 'failed') {
    console.log(`Failed: ${job.error}${job.error_code ? ` (${job.error_code})` : ''}`)
    if (job.done > 0) console.log(`What was ready is saved: ${job.url}`)
  } else {
    console.log(`Ready: ${job.url}`)
  }
  return job
}

async function create(kind, prompt, flags) {
  if (!['carousel', 'deck', 'design'].includes(kind) || !prompt) fail('usage: getwise create carousel|deck|design "<prompt>" [options]. See getwise help.')
  const source = typeof flags.source === 'string' ? readFileSync(flags.source, 'utf8') : undefined
  const job = await api('POST', '/api/connect/jobs', {
    kind,
    prompt,
    title: flags.title,
    count: flags.count ? Number(flags.count) : undefined,
    format: flags.format,
    device: flags.device,
    variants: flags.variants ? Number(flags.variants) : undefined,
    style_id: flags.style,
    tone: flags.tone,
    language: flags.language,
    source,
    project_id: flags.project,
  })
  return follow(job, flags)
}

async function main() {
  const [command, ...rest] = process.argv.slice(2)
  const { positional, flags } = parseArgs(rest)
  const print = (value) => console.log(flags.json ? JSON.stringify(value, null, 2) : value)
  try {
    switch (command) {
      case 'login':
        if (readCredentials()?.client_id) saveCredentials({ client_id: readCredentials().client_id })
        await login()
        break
      case 'logout':
        if (existsSync(CREDENTIALS)) rmSync(CREDENTIALS)
        console.log('Signed out on this computer.')
        break
      case 'whoami': {
        const me = await api('GET', '/api/connect/me')
        console.log(`${me.name} <${me.email}>`)
        break
      }
      case 'create': {
        const job = await create(positional[0], positional.slice(1).join(' '), flags)
        if (flags.json) console.log(JSON.stringify(job, null, 2))
        process.exitCode = job.status === 'failed' ? 2 : 0
        break
      }
      case 'edit': {
        const [project, number, ...words] = positional
        if (!project || !Number(number) || words.length === 0) fail('usage: getwise edit <project_id> <number> "<what to change>"')
        const job = await follow(await api('POST', '/api/connect/jobs', { kind: 'edit', project_id: project, slide: Number(number), prompt: words.join(' '), language: flags.language }), flags)
        if (flags.json) console.log(JSON.stringify(job, null, 2))
        process.exitCode = job.status === 'failed' ? 2 : 0
        break
      }
      case 'status':
        if (!positional[0]) fail('usage: getwise status <job_id>')
        print(await api('GET', `/api/connect/jobs/${positional[0]}`))
        break
      case 'list': {
        const projects = await api('GET', `/api/connect/projects${flags.kind ? `?kind=${encodeURIComponent(flags.kind)}` : ''}`)
        if (flags.json) print(projects)
        else for (const p of projects) console.log(`${p.project_id}  ${p.kind.padEnd(8)}  ${p.title}\n    ${p.url}`)
        break
      }
      case 'styles': {
        const styles = await api('GET', '/api/connect/styles')
        if (flags.json) print(styles)
        else if (styles.length === 0) console.log('No saved styles yet. Make one in the studio on the site.')
        else for (const s of styles) console.log(`${s.id}  ${s.name}`)
        break
      }
      case 'open': {
        const target = positional[0]
        if (!target) fail('usage: getwise open <project_id>')
        const url = target.startsWith('http') ? target : `${SITE}/studio/${target}`
        openBrowser(url)
        console.log(url)
        break
      }
      case undefined:
      case 'help':
      case '--help':
      case '-h':
        console.log(HELP)
        break
      default:
        fail(`unknown command "${command}". See getwise help.`)
    }
  } catch (error) {
    if (error.code === 'plan-required' || error.code === 'limit-reached') {
      console.error(`${error.message}`)
      process.exit(3)
    }
    fail(error.message)
  }
}

await main()
