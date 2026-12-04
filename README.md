# Charlie Gomprecht — portfolio

The site that used to live inside Cargo, now a set of plain files that
can be hosted anywhere. Nothing about the design has changed.

---

## The only file you need: `js/content.js`

Open it and you will recognise everything — the same lists you have
been editing all along, with the same notes next to each setting.

| What you want to change | Where it is in `js/content.js` |
|---|---|
| Your bio, email, Instagram, LinkedIn | the `ABOUT` block near the top |
| A project's title, year, description | its entry in `PROJECTS` |
| Which images are on a project page | the `images:` list in that project |
| The collage on the home page | the `WORKS` list further down |
| The background and text colour | `BG` and `FG`, near the bottom |
| The opening animation | `INTRO`, at the very top |

Everything else — `js/site.js`, `css/site.css` — is the machinery that
draws the site. You never need to open those.

---

## Changing something

1. Open **GitHub Desktop**. Make sure it says *No local changes* before
   you start, so you know you are beginning from a clean slate.
2. Edit `js/content.js` and save.
3. Look at it before you publish: double-click `index.html` and it opens
   in your browser, running off your own computer. Nobody else can see
   this version.
4. Happy with it? In GitHub Desktop you will see exactly what changed,
   in red and green. Type a short note in the box ("new calendar
   images"), click **Commit to main**, then **Push origin**.
5. About thirty seconds later the live site has it.

**If you break something**, you do not have to fix it. In GitHub Desktop,
right-click the change and choose **Discard changes** — the file goes
back to how it was. If you already pushed, the History tab has every
version you have ever published, and any of them can be restored. Nothing
you do is permanent any more, which was not true in Cargo.

---

## Adding a new project

Two steps, both in `js/content.js`.

**1. Add it to `PROJECTS`** — copy an existing block, change the words:

```js
  myproject: {
    title: "My New Project", meta: "2027",
    text: ["A sentence or two about it."],
    images: [{ src: "media/one.png", size: "f" },
             { src: "media/two.png", size: "h" }]
  },
```

`size: "f"` is full width, `size: "h"` is half width.

**2. Add it to `WORKS`** so it appears in the home page collage:

```js
  { src: "media/one.png", alt: "My New Project", project: "myproject" },
```

The `project:` name has to match the name you used in step 1 — that is
what links the collage image to its page.

For new images, drop the files into the `media/` folder and refer to them
as `media/whatever.png`.

---

## Before this goes live — two things

**1. Pull the images off Cargo.** Right now the site still loads its
images from Cargo's servers, so it will break if that account closes.

The easy way, no Terminal needed: go to the **Actions** tab on GitHub,
pick **Fetch media from Cargo** on the left, and click **Run workflow**.
It takes a couple of minutes and commits the results for you. Afterwards,
click **Fetch origin** in GitHub Desktop to bring them down to your
computer.

(If you would rather do it locally: `bash tools/fetch-media.sh` from the
repo folder, then commit.)

Either way it downloads all 94 files into `media/`, converts the five
iPhone `.HEIC` photos into a format browsers can actually show, and
repoints everything at the local copies.

**2. The headline font.** *Routed Gothic Wide* was being supplied by
Cargo. Off Cargo it falls back to the system sans — close, but not the
same. Put the font file in a `fonts/` folder and uncomment the
`@font-face` block at the bottom of `css/site.css`.

---

## Publishing

In the repository settings on GitHub, under **Pages**, set the source to
the `main` branch. The site appears at `yourname.github.io/portfolio`.

For a real address, buy a domain and add a file called `CNAME` at the top
of the repo containing just the domain name — then point the domain at
GitHub. Hosting and the HTTPS certificate are free and automatic.

---

## What changed in the move

- The code is split in three: your content, the engine, the styles.
  Before, all of it was one file, which is why every small edit meant
  rewriting the whole thing.
- Pages are told which one they are (`data-page="home"` / `"about"`)
  instead of guessing from the web address. The About page is now at
  `/about/` rather than `/aboutcontact-page`.
- The workaround that stopped Cargo from stealing the arrow keys is
  gone — there is no Cargo to fight any more.
- A leftover `.name-tag` block from the old Cargo CSS box was dropped.
  It sat underneath the site and never appeared.
