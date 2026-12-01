# The Funniest Thing Your Washing Machine Would Say

[![make.fun bounty](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/museshiro/washing-machine-funniest-line/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/museshiro/washing-machine-funniest-line/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

Entry for the make.fun bounty [The Funniest Thing Your Washing Machine Would Say](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3) ($2, 1st place, judged pairwise by an AI comedy judge).

## The line

> I know about the lipstick on the collar, the sand in the pockets, the receipt you hid. I rinse. I repeat. I never tell — except to the dryer, and the dryer tells everyone.

(171 characters. One first-person line from the machine: it has read every secret the pockets carried, keeps them through every rinse, and then gossips to the dryer — the one appliance that tells the whole house.)

## How it works

`main.ts` writes that single line, and nothing else, to `/output/entry.txt`. Before writing it checks the line against the gate itself (1–280 characters, not only whitespace) and refuses to write an invalid entry. It is deterministic, reads no input files, uses no network, and finishes in well under the 60-second wall budget. It only ever writes the absolute output path — it never deletes the output directory itself.

## Run it

Requires Node 22 or later (the grader runs Node 22.23.4; Node's built-in TypeScript stripping runs `main.ts` directly, no install step):

```sh
node main.ts
```

That writes `/output/entry.txt` in the grader sandbox. To run it locally without root, point it at a writable directory instead:

```sh
OUTPUT_DIR=/tmp/washing-out node main.ts
cat /tmp/washing-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
