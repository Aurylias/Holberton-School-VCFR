# _printf - AI-assisted code review

A reflective technical blog post about the [`_printf`](../holbertonschool-printf-main) team project: the code was reviewed by an AI assistant (Claude) under strict rules (review only, no rewriting, no fixing), and every finding was then checked and discussed.

## Contents

| File | Description |
| --- | --- |
| [`Reflective_Technical_Blog_Post.md`](Reflective_Technical_Blog_Post.md) | The full article |

## What the article covers

- **Focus area:** handling variadic arguments (`va_list`) across a function-pointer dispatch table.
- **The prompt:** how the review was framed, and what the AI was not allowed to do.
- **Findings:** strengths (modular design, extensible dispatch table, `NULL` string handling) and weaknesses (`va_list` passed by value, `INT_MIN` negation, unchecked `write` return values, one system call per character, duplicated files).
- **Critical evaluation:** which findings were right, and which design choices we would make differently today.
- **AI as a reviewer:** where it reasoned well about C semantics, and where it made unstated assumptions (the target platform) that need to be checked.

## Skills shown

- Reading and critiquing C code for portability and undefined behaviour
- Writing a precise prompt with explicit constraints
- Verifying AI output instead of taking it at face value
- Technical writing

## Author

- Bryce Vermorel - [@Aurylias](https://github.com/Aurylias)
