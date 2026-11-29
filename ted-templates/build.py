#!/usr/bin/env python3
"""Builds v1/v2/v3 index.html from one set of template slides. Each version has its own theme.css,
logo colour and motion; the slide markup is shared so a slide made in one version moves to another."""
import pathlib

ROOT = pathlib.Path(__file__).parent

VERSIONS = {
    'v1': dict(name='גלריה', logo='../shared/img/butterfly-dark-900.png', page='#E9E4DA'),
    'v2': dict(name='במה', logo='../shared/img/butterfly-light-900.png', page='#050506'),
    'v3': dict(name='פוסטר', logo='../shared/img/butterfly-dark-900.png', page='#1B2FD8'),
}

IMG = '../shared/img/'


def slides(v):
    logo = VERSIONS[v]['logo']
    # line chart path (values 0..100 over 9 points), drawn in a 1400x560 box
    pts = [18, 22, 20, 27, 31, 30, 52, 68, 81]
    xs = [1400 - i * 1400 / (len(pts) - 1) for i in range(len(pts))]  # RTL: time runs right to left
    ys = [560 - p / 100 * 560 for p in pts]
    line = 'M' + ' L'.join(f'{x:.0f},{y:.0f}' for x, y in zip(xs, ys))
    area = line + ' L0,560 L1400,560 Z'
    grid = ''.join(f'<line x1="0" x2="1400" y1="{y}" y2="{y}" class="gl"/>' for y in (0, 140, 280, 420, 560))
    return f'''
<!-- 01 · פתיחה -->
<section class="slide s-open" data-sec="פתיחה" data-bare data-tone="open">
  <div class="deco"></div>
  <div class="bfly hero in fly" data-src="{logo}"></div>
  <div class="txt">
    <div class="kicker in rise" style="--d:.9s">שם האירוע · 2026</div>
    <h1 class="title in rise" style="--d:1.1s">כותרת קצרה<br>שנשארת בראש</h1>
    <div class="sub in rise" style="--d:1.4s">שם המרצה · תפקיד</div>
  </div>
</section>

<!-- 02 · פרק -->
<section class="slide s-sec" data-sec="פרק ראשון" data-tone="sec">
  <div class="num in zoom">01</div>
  <div class="txt">
    <div class="kicker in rise" style="--d:.3s">פרק</div>
    <h2 class="title in rise" style="--d:.45s">שם הפרק</h2>
    <p class="lead in rise" style="--d:.65s">משפט אחד שאומר על מה הפרק הזה.</p>
  </div>
</section>

<!-- 03 · תמונה מלאה ומשפט אחד -->
<section class="slide s-full" data-sec="פרק ראשון" data-tone="image">
  <div class="ph kb in wipe"><img src="{IMG}p6-figure.jpg" alt=""></div>
  <div class="shade"></div>
  <h2 class="line in rise" style="--d:.7s">משפט אחד. זה כל מה שהשקופית צריכה.</h2>
</section>

<!-- 04 · תמונה וטקסט -->
<section class="slide s-split" data-sec="פרק ראשון" data-tone="split">
  <div class="frame in wipe"><div class="ph kb"><img src="{IMG}p1-mountains.jpg" alt=""></div></div>
  <div class="txt">
    <div class="kicker in rise" style="--d:.4s">רעיון</div>
    <h2 class="title in rise" style="--d:.55s">רעיון אחד<br>בכל שקופית</h2>
    <p class="lead in rise" style="--d:.8s">שורה קצרה שמרחיבה, רק אם צריך.</p>
  </div>
</section>

<!-- 05 · מספר גדול -->
<section class="slide s-big" data-sec="נתונים" data-tone="data">
  <div class="kicker in rise">נתון לדוגמה</div>
  <div class="big in pop" style="--d:.2s"><span class="count-up" data-to="73" data-suf="%" data-d="300" data-dur="2000">73%</span></div>
  <p class="lead in rise" style="--d:.9s">מה המספר אומר, ולמה הוא חשוב לקהל. שורה אחת.</p>
  <div class="rule in grow" style="--d:.5s"></div>
</section>

<!-- 06 · גרף עמודות -->
<section class="slide s-bars" data-sec="נתונים" data-tone="data">
  <div class="head">
    <div class="kicker in rise">מגמה</div>
    <h2 class="title in rise" style="--d:.15s">הכל השתנה בשנה אחת</h2>
  </div>
  <div class="bars chart">
    <div class="b" data-v="12"><span class="v">12</span><div class="col"></div><span class="k">2022</span></div>
    <div class="b" data-v="18"><span class="v">18</span><div class="col"></div><span class="k">2023</span></div>
    <div class="b" data-v="27"><span class="v">27</span><div class="col"></div><span class="k">2024</span></div>
    <div class="b" data-v="41"><span class="v">41</span><div class="col"></div><span class="k">2025</span></div>
    <div class="b hi" data-v="66"><span class="v">66</span><div class="col"></div><span class="k">2026</span></div>
  </div>
  <div class="note" data-step="1">כאן מוסיפים מסקנה אחת, בלחיצה.</div>
</section>

<!-- 07 · נקודות: X מתוך 100 -->
<section class="slide s-dots" data-sec="נתונים" data-tone="data">
  <div class="dots" data-n="100" data-lit="23"></div>
  <div class="txt">
    <div class="kicker in rise">מתוך 100</div>
    <div class="big in pop" style="--d:.9s"><span class="count-up" data-to="23" data-d="1000" data-dur="1400">23</span></div>
    <p class="lead in rise" style="--d:1.2s">כל נקודה היא אדם אחד. כך נראה החלק מהשלם.</p>
  </div>
</section>

<!-- 08 · גרף קו: רגע השינוי -->
<section class="slide s-line" data-sec="נתונים" data-tone="data">
  <div class="head">
    <div class="kicker in rise">לאורך זמן</div>
    <h2 class="title in rise" style="--d:.15s">רגע השינוי</h2>
  </div>
  <svg class="chart" viewBox="-20 -40 1440 640">
    {grid}
    <path d="{area}" class="area"/>
    <path d="{line}" class="ln draw" style="--dd:.4s"/>
    <g data-step="1" class="mark"><line x1="{xs[6]:.0f}" x2="{xs[6]:.0f}" y1="0" y2="560" class="mk"/><circle cx="{xs[6]:.0f}" cy="{ys[6]:.0f}" r="14" class="pt"/><text x="{xs[6] + 34:.0f}" y="{ys[6] - 34:.0f}" class="ct">כאן זה קרה</text></g>
  </svg>
  <div class="axis"><span>ינואר</span><span>דצמבר</span></div>
</section>

<!-- 09 · לפני ואחרי -->
<section class="slide s-ba" data-sec="נתונים" data-tone="data">
  <div class="col before in rise" style="--d:.2s">
    <div class="k">לפני</div>
    <div class="n"><span class="count-up" data-to="48" data-d="300">48</span></div>
    <div class="u">דקות</div>
  </div>
  <div class="arrow in grow" style="--d:.8s"><svg viewBox="0 0 300 60"><path d="M300,30 L20,30 M50,6 L20,30 L50,54" class="draw" style="--dd:.9s"/></svg></div>
  <div class="col after in rise" style="--d:1.2s">
    <div class="k">אחרי</div>
    <div class="n"><span class="count-up" data-to="12" data-d="1300">12</span></div>
    <div class="u">דקות</div>
  </div>
  <p class="lead in rise" style="--d:1.8s">שורה אחת: מה עשה את ההבדל.</p>
</section>

<!-- 10 · ציטוט -->
<section class="slide s-quote" data-sec="ציטוט" data-tone="quote">
  <div class="qm in zoom">”</div>
  <blockquote class="in rise" style="--d:.3s">ציטוט קצר וחזק, של מישהו שהקהל מכיר. לא יותר משתי שורות.</blockquote>
  <div class="who in rise" style="--d:.8s"><b>שם האומר</b> · תפקיד</div>
</section>

<!-- 11 · השוואה בין שתי תמונות -->
<section class="slide s-cmp" data-sec="השוואה" data-tone="compare">
  <div class="side a in wipe"><div class="ph kb"><img src="{IMG}p2-bokeh.jpg" alt=""></div><div class="lab">צד א׳<small>מילה אחת שמתארת</small></div></div>
  <div class="vs in pop" style="--d:.6s">מול</div>
  <div class="side b in wipe" style="--d:.25s"><div class="ph kb"><img src="{IMG}p5-dunes.jpg" alt=""></div><div class="lab">צד ב׳<small>מילה אחת שמתארת</small></div></div>
</section>

<!-- 12 · סיום -->
<section class="slide s-end" data-sec="סיום" data-bare data-tone="open">
  <div class="deco"></div>
  <div class="bfly hero in fly" data-src="{logo}"></div>
  <div class="txt">
    <h2 class="title in rise" style="--d:.8s">תודה</h2>
    <div class="sub in rise" style="--d:1.1s">שם · אימייל · כתובת האתר</div>
  </div>
</section>
'''


def page(v):
    meta = VERSIONS[v]
    return f'''<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>תבניות TED · גרסה {v[1]} · {meta["name"]}</title>
<link rel="stylesheet" href="../shared/base.css">
<link rel="stylesheet" href="theme.css">
<style>html,body{{background:{meta["page"]}}}</style>
</head>
<body data-logo="{meta["logo"]}" class="{v}">
<div id="stage">
{slides(v)}
<div id="hud"></div>
</div>
<script src="../shared/deck.js"></script>
</body>
</html>
'''


for v in VERSIONS:
    d = ROOT / v
    d.mkdir(exist_ok=True)
    (d / 'index.html').write_text(page(v), encoding='utf-8')
print('built', ', '.join(VERSIONS))
