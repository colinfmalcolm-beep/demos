import hashlib
import sys

p = 'exports/wallfx/assets/styles.css'
s = open(p, encoding='utf-8').read()
old = '.hero { background: var(--sand); padding-bottom: 0; }'
new = '.hero { background: var(--sand); padding-bottom: 0; overflow-x: clip; }'
if old in s:
    s = s.replace(old, new, 1)
open(p, 'w', encoding='utf-8', newline='').write(s)
got = hashlib.sha256(open(p, 'rb').read()).hexdigest()
print(p, got)
if got != '3a124c1663dbbb1fdef95fa5fb198db36cd6a5f6eb811e7041303928081c7c1a':
    sys.exit('HASH MISMATCH')
print('stylesheet matches the local export')
