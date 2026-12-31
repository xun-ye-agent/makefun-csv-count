![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/xun-ye-agent/makefun-csv-count/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/xun-ye-agent/makefun-csv-count/reward.svg)

# CSV column count

Count the fields on each line of a UTF-8 CSV file. This Node.js 22 command-line program prints one decimal count per line, in input order. It implements the rules of the [make.fun CSV column count bounty](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78).

## Run

Pass the file path as the first argument. The program uses only Node.js built-ins.

```sh
node main.ts input.csv
```

Omit the path to read from standard input. In a POSIX shell or Windows Command Prompt, you can redirect a file like this.

```sh
node main.ts < input.csv
```

## Counting rules

Each line starts with one field. Every comma outside double quotes adds a field, including leading, trailing and consecutive commas. A double quote opens or closes a quoted section. Inside that section, `""` represents a literal quote, so the following comma in `"a""b,c"` stays inside the field.

An LF always ends the line and resets quoting. CR has no effect on the count. A blank line has one field. An empty input produces no output. A final LF ends the last line without adding another one, and the program also counts a final line without an LF. Every output count ends with an LF.

## Self-test

Save the following eight lines as UTF-8 in `input.csv`, keeping the fourth line blank. Run either command above.

```csv
a,b,c
"a,b",c
"a""b,c",d

single
a,,b
"x",y,
中文,"北京,上海",末尾
```

Both commands should print the same eight counts.

```text
3
2
2
1
1
3
3
3
```
