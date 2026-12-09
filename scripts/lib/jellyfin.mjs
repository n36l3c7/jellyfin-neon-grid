// Minimal Jellyfin API client for the local test server.
const CLIENT = 'MediaBrowser Client="Neon Grid Tests", Device="Scripts", DeviceId="neon-grid-scripts", Version="1.0.0"';

export class Jellyfin {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
    this.token = null;
    this.userId = null;
  }

  async request(method, path, { query, body, rawBody, contentType, allowStatus = [] } = {}) {
    const url = new URL(this.baseUrl + path);
    for (const [key, value] of Object.entries(query ?? {})) {
      url.searchParams.set(key, String(value));
    }
    const headers = { Authorization: this.token ? `${CLIENT}, Token="${this.token}"` : CLIENT };
    let payload;
    if (rawBody !== undefined) {
      payload = rawBody;
      headers['Content-Type'] = contentType;
    } else if (body !== undefined) {
      payload = JSON.stringify(body);
      headers['Content-Type'] = 'application/json';
    }
    const response = await fetch(url, { method, headers, body: payload });
    if (!response.ok && !allowStatus.includes(response.status)) {
      const text = await response.text();
      throw new Error(`${method} ${path} failed with ${response.status}: ${text.slice(0, 300)}`);
    }
    const text = await response.text();
    if (!text) {
      return null;
    }
    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  }

  get(path, query) {
    return this.request('GET', path, { query });
  }

  post(path, body, query) {
    return this.request('POST', path, { body, query });
  }

  async waitUntilUp(timeoutMs = 120000) {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
      try {
        const info = await this.get('/System/Info/Public');
        if (info && info.Version) {
          return info;
        }
      } catch {
        // Server not accepting connections yet.
      }
      await new Promise((done) => setTimeout(done, 2000));
    }
    throw new Error(`Jellyfin did not answer at ${this.baseUrl}. Is the container running?`);
  }

  async login(user, password) {
    const result = await this.post('/Users/AuthenticateByName', { Username: user, Pw: password });
    this.token = result.AccessToken;
    this.userId = result.User.Id;
    return result;
  }
}
