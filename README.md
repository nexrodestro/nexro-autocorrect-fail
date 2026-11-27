# Funniest Autocorrect Fail

A make.fun entry: a single line, under 200 characters, that reads as a funny
autocorrect fail and nothing else.

## The line

> Meant to text my grandma 'happy birthday.' Autocorrect sent 'happy
> birthday, Brenda.' My grandma is not Brenda. Brenda is delighted.

## How it works

`main.ts` writes that single line to `/output/entry.txt`. The output is
fully deterministic: a fixed string, no dates, no randomness, no environment
reads, so every run produces the exact same bytes.

Run it with Node 22.18+ (the grader runs 22.23.4):

```sh
node main.ts
```

## License

MIT — see `LICENSE`.
