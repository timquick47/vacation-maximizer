"""Run after any change to the app's files. Gives sw.js a new cache name so phones pick up the new version."""
import hashlib, json, re
sw = open('sw.js').read()
files = [f for f in json.loads(re.search(r'FILES=(\[.*?\]);', sw).group(1)) if f != './']
tag = hashlib.sha256(b''.join(open(f, 'rb').read() for f in files)).hexdigest()[:10]
open('sw.js', 'w').write(re.sub(r"const C='vacation-maximizer-\w+'", f"const C='vacation-maximizer-{tag}'", sw, count=1))
print('Cache name is now vacation-maximizer-' + tag)
