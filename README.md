# Thru the Looking Glass

*A test of character.* A page for tabletop RPG and LitRPG players to explore
what drives their characters. It covers five motivations, each with a mirror;
the player answers situational questions as their character to see where the
character fits, saves several characters, and retakes the test as a
character changes.

**Try the early preview:** https://mrdatawolf.github.io/ThruTheGlass/

Work in progress: see [PLAN.md](PLAN.md) for status and [SPEC.md](SPEC.md)
for the design. Characters are saved in your browser only; use Export to
keep a copy.

## Getting started

No build, packages or backend. Serve the folder and open it:

```sh
./start.sh        # or start.bat on Windows; runs the checks, then serves
python serve.py   # serve only
```

Then visit `http://localhost:8000/` (pass another port as an argument if
8000 is busy). Browsers block ES modules from `file://`, so opening
`index.html` directly won't work.

## Testing

```sh
node --experimental-vm-modules verify.cjs
```

## Project structure

| File | Purpose |
|---|---|
| `index.html` | The page |
| `style.css` | Styles |
| `motivation.js` | Model data, questions and scoring (no DOM) |
| `app.js` | Rendering, character storage, quiz flow |
| `verify.cjs` | Browser-free checks |
| `serve.py` | Local server with correct MIME types |

## Examples

Pair	Face	Mirror	Limit
power	Responsibility of power	Entitlement of power	What power is for
justice	Seeker of justice	Vengeance seeker	How much retribution is enough
good	Upholder of good	Arbiter of good	Who decides what is good
control	Learning to control power	Consumed by power	The power itself
thrill	Thrill seeker	Chaos seeker	Nothing (the most fragile)


## License

[MIT](LICENSE)
