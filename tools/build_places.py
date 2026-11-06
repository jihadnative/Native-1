"""Build assets/places.json: every time zone name (and its old aliases) mapped to
its country and the region whose plants it gets. Stops if any country in the
ISO list has no region."""
import json, pathlib, re
ZI = pathlib.Path('/usr/share/zoneinfo')
names = dict(l.split('\t')[:2] for l in (ZI / 'iso3166.tab').read_text().splitlines() if l and not l.startswith('#'))
zone_cc = {}
for l in (ZI / 'zone.tab').read_text().splitlines():
    if l and not l.startswith('#'):
        p = l.split('\t'); zone_cc[p[2]] = p[0]
links = {}
for l in (ZI / 'tzdata.zi').read_text().splitlines():
    if l.startswith('L '): _, target, alias = l.split(); links[alias] = target

R = {
 'greatLakes': 'US CA PM',
 'desert': 'MX',
 'caribbean': 'AG AI AW BB BL BQ BS BZ BM CR CU CW DM DO GD GP GT HN HT JM KN KY LC MF MQ MS NI PA PR SV SX TC TT VC VG VI CO VE GY SR GF',
 'southAmerica': 'AR BO BR CL EC PE PY UY FK',
 'northernEurope': 'GB IE IS FO NO SE FI DK DE NL BE LU FR PL CZ SK HU LT LV EE BY UA RU MD RO GG JE IM AX',
 'alps': 'CH AT LI SI',
 'mediterranean': 'ES PT IT GR MT MC SM VA AD HR BA ME AL MK RS BG XK CY TR IL PS LB GI MA DZ TN',
 'middleEast': 'SA AE QA BH KW OM YE IQ IR JO SY EG LY AF KZ UZ TM TJ KG AZ AM GE EH',
 'southAsia': 'IN PK BD LK NP BT MV IO',
 'eastAsia': 'CN JP KR KP TW HK MO MN',
 'southeastAsia': 'TH VN LA KH MM MY SG ID PH BN TL',
 'africa': 'AO BF BI BJ BW CD CF CG CI CM CV DJ ER ET GA GH GM GN GQ GW KE KM LR LS MG ML MR MU MW MZ NA NE NG RE RW SC SD SH SL SN SO SS ST SZ TD TG TZ UG YT ZA ZM ZW',
 'australia': 'AU NF CX CC',
 'newZealand': 'NZ',
 'pacific': 'FJ PG SB VU NC PF WS TO TV KI NR MH FM PW GU MP AS NU TK WF PN UM CK',
 'polar': 'GL AQ BV HM TF GS SJ',
}
cc_region = {}
for r, codes in R.items():
    for c in codes.split():
        assert c not in cc_region, f'{c} twice'; cc_region[c] = r
missing = sorted(set(names) - set(cc_region))
assert not missing, f'no region for: {[(c, names[c]) for c in missing]}'
# Big countries split by time zone.
OVER = {
 'america/los_angeles': 'california',
 **{z: 'desert' for z in ['america/phoenix', 'america/denver', 'america/boise']},
 **{z: 'pacificNW' for z in ['america/anchorage', 'america/juneau', 'america/sitka', 'america/nome', 'america/yakutat', 'america/metlakatla', 'america/vancouver', 'america/whitehorse', 'america/dawson', 'america/fort_nelson', 'america/creston', 'america/dawson_creek']},
 **{z: 'pacific' for z in ['pacific/honolulu', 'america/adak', 'pacific/easter', 'pacific/galapagos']},
 **{z: 'polar' for z in ['america/iqaluit', 'america/rankin_inlet', 'america/resolute', 'america/cambridge_bay', 'america/inuvik']},
 **{z: 'caribbean' for z in ['america/cancun', 'america/merida']},
 'asia/urumqi': 'middleEast',
}
out = {}
def put(z, target):
    cc = zone_cc.get(z) or zone_cc.get(target)
    if not cc: return
    out[z] = f'{cc} {OVER.get(target.lower(), OVER.get(z.lower(), cc_region[cc]))}'
for z in zone_cc: put(z, z)
for a, t in links.items():
    while t in links: t = links[t]
    if a not in out: put(a, t)
used = {v.split()[0] for v in out.values()}
# Bouvet and Heard Islands are uninhabited and have no time zone of their own.
assert set(names) - {'BV', 'HM'} <= used, sorted(set(names) - used)
dst = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'places.json'
dst.write_text(json.dumps(out, separators=(',', ':'), sort_keys=True))
print(len(names), 'countries,', len(out), 'zone names ->', dst, dst.stat().st_size, 'bytes')
