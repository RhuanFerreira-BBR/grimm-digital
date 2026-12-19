<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
  version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>XML Sitemap — Grimm</title>
        <style>
          :root {
            --ink: #0a0a0b;
            --ink-soft: #121214;
            --ink-raised: #17181a;
            --bone: #ede6da;
            --bone-muted: #aba49a;
            --bone-subtle: #969086;
            --hairline: #2a2927;
            --candle: #d9a441;
            --moss: #5a6650;
          }
          * {
            box-sizing: border-box;
          }
          body {
            margin: 0;
            background: var(--ink);
            color: var(--bone);
            font-family: Inter, system-ui, -apple-system, sans-serif;
            line-height: 1.5;
            -webkit-font-smoothing: antialiased;
          }
          .wrap {
            max-width: 1120px;
            margin: 0 auto;
            padding: 48px 24px 72px;
          }
          header {
            border-bottom: 1px solid var(--hairline);
            padding-bottom: 24px;
            margin-bottom: 32px;
            display: flex;
            flex-wrap: wrap;
            align-items: flex-end;
            justify-content: space-between;
            gap: 16px;
          }
          .eyebrow {
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 12px;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--candle);
            display: block;
            margin-bottom: 8px;
          }
          h1 {
            font-family: Georgia, 'Times New Roman', serif;
            font-weight: 500;
            font-size: 36px;
            line-height: 1.1;
            margin: 0;
            color: var(--bone);
          }
          h1 em {
            font-style: italic;
            color: var(--candle);
          }
          .meta {
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 12px;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--bone-muted);
          }
          .badge {
            display: inline-block;
            background: var(--moss);
            color: var(--bone);
            padding: 3px 8px;
            border-radius: 4px;
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 11px;
            letter-spacing: 0.12em;
          }
          .table-wrap {
            background: var(--ink-soft);
            border: 1px solid var(--hairline);
            border-radius: 8px;
            overflow-x: auto;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
            font-size: 14px;
          }
          thead th {
            background: var(--ink-raised);
            border-bottom: 1px solid var(--hairline);
            padding: 14px 16px;
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 11px;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--candle);
            font-weight: 500;
          }
          tbody td {
            padding: 14px 16px;
            border-bottom: 1px solid var(--hairline);
            vertical-align: top;
          }
          tbody tr:last-child td {
            border-bottom: none;
          }
          tbody tr:hover {
            background: var(--ink-raised);
          }
          a {
            color: var(--bone);
            text-decoration: none;
            word-break: break-all;
          }
          a:hover {
            color: var(--candle);
            text-decoration: underline;
            text-underline-offset: 4px;
          }
          .mono {
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 12px;
            color: var(--bone-muted);
            white-space: nowrap;
          }
          .alternates {
            margin-top: 6px;
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
          }
          .alt-pill {
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 11px;
            color: var(--bone-subtle);
            border: 1px solid var(--hairline);
            background: var(--ink);
            padding: 2px 7px;
            border-radius: 4px;
          }
          .alt-pill:hover {
            border-color: var(--candle);
            color: var(--candle);
            text-decoration: none;
          }
          footer {
            margin-top: 28px;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 12px;
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 12px;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--bone-subtle);
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <header>
            <div>
              <span class="eyebrow">INDEX // GRIMMDEV.COM</span>
              <h1>XML <em>Sitemap</em></h1>
            </div>
            <div class="meta">
              <span class="badge">
                <xsl:value-of select="count(sitemap:urlset/sitemap:url)" /> URLs
              </span>
            </div>
          </header>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>URL &amp; Hreflang Alternates</th>
                  <th>Priority</th>
                  <th>Frequency</th>
                  <th>Last Modified</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td>
                      <a href="{sitemap:loc}">
                        <xsl:value-of select="sitemap:loc" />
                      </a>
                      <xsl:if test="xhtml:link">
                        <div class="alternates">
                          <xsl:for-each select="xhtml:link">
                            <a class="alt-pill" href="{@href}">
                              <xsl:value-of select="@hreflang" />
                            </a>
                          </xsl:for-each>
                        </div>
                      </xsl:if>
                    </td>
                    <td class="mono">
                      <xsl:value-of select="sitemap:priority" />
                    </td>
                    <td class="mono">
                      <xsl:value-of select="sitemap:changefreq" />
                    </td>
                    <td class="mono">
                      <xsl:value-of select="substring(sitemap:lastmod, 1, 10)" />
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </div>

          <footer>
            <span>GRIMM. — GRIMMDEV.COM</span>
            <a href="/">← Back to grimmdev.com</a>
          </footer>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
