import { getCorsOptions } from './cors-options';

describe('CORS options', () => {
  it('fails closed when no origins are configured', () => {
    const options = getCorsOptions({});

    expect(options.origin).toBe(false);
    expect(options.credentials).toBe(true);
  });

  it('uses only the configured application and redirect origins', () => {
    const options = getCorsOptions({
      ALLOWED_ORIGINS:
        'https://vunph.click,https://vunph.id.vn, http://localhost:5173,',
      ALLOWED_REDIRECT_ORIGINS: 'https://other.example',
    });

    expect(options.origin).toEqual([
      'https://vunph.click',
      'https://vunph.id.vn',
      'http://localhost:5173',
      'https://other.example',
    ]);
    expect(options.origin).not.toContain('*');
    expect(options.credentials).toBe(true);
    expect(options.exposedHeaders).toEqual([
      'X-Sso-Session-Token',
      'Mcp-Session-Id',
    ]);
    expect(options.allowedHeaders).toEqual(
      expect.arrayContaining(['Mcp-Session-Id', 'MCP-Protocol-Version']),
    );
  });

  it('automatically appends huyenhocapp.com subdomains when production origins are configured', () => {
    const options = getCorsOptions({
      NODE_ENV: 'production',
      ALLOWED_ORIGINS: 'https://vunph.id.vn',
    });

    expect(options.origin).toEqual(
      expect.arrayContaining([
        'https://vunph.id.vn',
        'https://huyenhocapp.com',
        'https://tuvi.huyenhocapp.com',
        'https://note.huyenhocapp.com',
      ]),
    );
  });
});
