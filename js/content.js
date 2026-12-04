/* ============================================================
   CONTENT  —  this is the file you edit.
   Everything on the site comes from the lists below.
   Nothing here is code you can break by changing the words.
   ============================================================ */

  var NAME = "Charlie Gomprecht";
  var LOGO = "media/C323-header-website.png";       /* paste your handwritten "charlie" image link between the quotes; leave "" to use the typed name */
  var LOGO_H = 48;     /* logo height in px (top bar is 84px tall, so about 18px of space above and below) */
  var STACK = 1;       /* how many images stay visible at once: 1 = each click replaces the previous project (raise it, e.g. to 3, to bring back the layered collage) */
  var TOP = 84;        /* top bar height in px */
  var TRAIL_COLORS = ["#8fc4ff", "#ff5aaa", "#6e3b6f", "#5a5233", "#d3a395", "#a87468", "#6b4226"];  /* About page drawing colours, shown as swatches at the bottom left (the first one is the starting colour). Add or swap any hex codes: light blue, hot pink, plum, olive, dusty rose, terracotta, brown */
  var TRAIL_MS = 900;     /* how long the trail takes to disappear */
  var BOT = 48;        /* bottom bar height in px */
  var INTRO = true;       /* opening screen: your logo in the middle with a hand-drawn line drawing out under it. Set to false to turn it off */
  var INTRO_MIN = 2200;   /* the shortest the opening screen stays, in milliseconds (it also waits for the first project to load) */
  var INTRO_MAX = 6000;   /* the longest it ever stays, in milliseconds, even if the first project is slow to load */
  var INTRO_ONCE = false; /* true = only show it once per visit (coming back from the About page skips it) */

  /* ABOUT PAGE: edit the words, email and links here */
  var ABOUT_PATH = "/about/";
  var ABOUT = {
    role: "Graphic designer",
    gif: "media/O321-aboutme-nobg.gif",
    text: ["Hi, I'm Charlie.",
           "I came to graphic design by way of a lifetime of handmade crafting. Before I thought of myself as an animator, I was interested in looking closely at the pieces of the world around me and the stories attached to them. My background in painting specifically taught me to pay attention to texture, color, composition, and the feeling an image can create. Painting also taught me to be curious. I think that curiosity is still at the center of my work.",
           "As a designer, I am drawn to things that are tactile, imperfect, nostalgic, and a little strange: old photographs, vintage clothing, found objects, handmade marks, imperfections, printed ephemera, natural forms, and things that show evidence of being used and lived in. I often find myself looking backward in order to make sense of the present. This interest in history and memory has become paramount to my design approach.",
           "I bring a background in fine art, education, and handmade crafts into my design practice. I think this makes me particularly interested in design as an experience rather than simply an image. I am zooming in on the intersection between my computer and what can be made by hand. In a world that is only continuing to rely on mechanical and robotic design, I want my work to be honest and human, with all of the imperfections that would imply."],
    email: "charliegomp@gmail.com",
    links: [{ text: "Instagram", href: "https://www.instagram.com/charliegomp/" },
            { text: "LinkedIn", href: "https://www.linkedin.com/in/charlie-gomprecht-625690195/" }]
  };

  var PROJECTS = {
    mystic: {
      title: "The Feminine Mystic", meta: "Parsons, 2025",
      text: ["This project explores how society, particularly under patriarchal systems, has historically perceived women who engage in forms of magic and non-religious spiritual practices. Women associated with mysticism have often been silenced, marginalized, and even punished for practicing beliefs outside of dominant religious structures. They have frequently been labeled as “evil” or “monstrous,” reinforcing harmful stereotypes that persist in cultural narratives."],
      images: [{ src: "media/F322-taor-2.gif", size: "f" },
               { src: "media/O321-tfmlogooutline-01.png", size: "f" },
               { src: "media/W321-Dusty-Lavender-Moon-Phase-Witch-Hat.png", size: "h" },
               { src: "media/S287-verticalbillboard.png", size: "h" },
               { src: "media/Z322-The-feminine-mystic-box-design.png", size: "f" },
               { src: "media/I321-Screenshot-2026-11-05-at-6.35.16PM.png", size: "f" },
               { src: "media/K287-46coverimage.png", size: "h" },
               { src: "media/G287-46tableofcontents.png", size: "h" }]
    },
    editorial: {
      title: "Editorial Design", meta: "",
      text: [],
      images: [{ src: "media/Y322-Screenshot-2025-12-17-at-2.02.59PM.png", size: "f" },
               { src: "media/V270-Screenshot-2025-12-17-at-2.03.17PM.png", size: "f" },
               { src: "media/U270-Screenshot-2025-12-17-at-2.03.30PM.png", size: "f" }]
    },
    newport: {
      title: "Newport Folk", meta: "",
      text: [],
      images: [{ src: "media/Q322-newportgifwhite.gif", size: "f" },
               { src: "media/I322-mockup_2.png", size: "f" },
               { src: "media/Z270-Screenshot-2025-12-17-at-9.39.20PM.png", size: "h" },
               { src: "media/Y320-Screenshot-2026-10-30-at-11.25.45AM.png", size: "h" },
               { src: "media/T270-Screenshot-2025-12-17-at-9.39.51PM.png", size: "h" },
               { src: "media/S320-Screenshot-2026-10-30-at-11.27.55AM.png", size: "h" },
               { src: "media/O320-Screenshot-2026-10-30-at-11.26.18AM.png", size: "f" }]
    },
    everytown: {
      title: "Everytown for Gun Safety", meta: "",
      text: ["Designs I made during my internship at Everytown for Gun Safety."],
      images: [{ src: "media/U322-Students-AWB_Artboard-1-copy-36.png", size: "f" },
               { src: "media/U323-Blog-Image-ATF34-062426.png", size: "f" },
               { src: "media/H323-tiltedmap-15.png", size: "f" },
               { src: "media/O323-Survivors-Value-Statement-1-01.png", size: "h" },
               { src: "media/J323-A-Gun-Leaves-No-Room090826-03.png", size: "h" },
               { src: "media/H323-FOF-Myth-Facts_111726-03.png", size: "h" },
               { src: "media/X323-MDA-Thankyou-for-voting.png", size: "h" },
               { src: "media/Z323-Women-US-28x.png", size: "h" },
               { src: "media/T323-Demand-A-Seat-Postcard-110326-01.png", size: "h" },
               { src: "media/G323-SDA_Protect-Kids_063026-02.png", size: "h" },
               { src: "media/W323-AFZ-If-Your-Vote-Didnt-Matter091526-03.png", size: "h" }]
    },
    linger: {
      title: "“Linger” silkscreen print", meta: "",
      text: ["“Linger” is a silkscreen 9 edition print. In this project, I thought about the idea of visiting people in your subconscious and dreams, which is where the quote “You were in my dream last night” comes from.",
             "The image is one of my late aunt and my two cousins that I warped on the top and bottom to frame the central image. I wanted this composition to feel dreamlike and ethereal to represent both the quote and subject matter."],
      images: [{ src: "media/W322-pink-vsn.png", size: "f" },
               { src: "media/R319-IMG_8274.webp", size: "f" }]
    },
    calendar: {
      title: "2026 Calendar", meta: "2026",
      text: ["I designed an analog calendar for 2026 inspired by my trip to Ireland. All imagery is my own.",
             "( Sold out 50 copies! )"],
      images: [{ src: "media/K322-webcalgif.gif", size: "f" },
               { src: "media/S271-Screenshot-2025-12-28-at-8.46.00AM.png", size: "f" },
               { src: "media/C315-IMG_4246.webp", size: "h" },
               { src: "media/W315-IMG_7767.webp", size: "h" }]
    },
    goodco: {
      title: "Good Company", meta: "2026",
      text: ["Branding and poster design for @goodcompany_maine, a bi-annual pop-up event in Portland, ME that celebrates small businesses."],
      images: [{ src: "media/H322-11-poster-11.png", size: "f" },
               { src: "media/L322-GC2-nobackground.png", size: "f" },
               { src: "media/O320-IMG_7783.webp", size: "h" },
               { src: "media/X320-IMG_7781.webp", size: "h" }]
    },
    animations: {
      title: "Animations", meta: "",
      text: [],
      images: [{ src: "media/F323-dance2.mp4", size: "f" },
               { src: "media/J302--.png", size: "h" },
               { src: "media/C284-bdayinvite_3.png", size: "h" },
               { src: "media/M326-wide-fern.mp4", size: "f" }]
    },
    stax: {
      title: "STAX: record label reimagining", meta: "",
      text: ["I reimagined a record label from the 70’s, STAX. I created a dynamic logo ident as well as posters, Youtube landing page, OOH mockups, an updated logo, and more..."],
      images: [{ src: "media/O322-4-19version.mp4", size: "f" },
               { src: "media/X292-isaachayesrecord-edited.png", size: "f" },
               { src: "media/O323-otis-gif.gif", size: "h" },
               { src: "media/E323-samanddave-gif.gif", size: "h" }
               /* Still to add once uploaded to Cargo: billboard-dark-gif, billboard-gif, isaachayes-gif, landingpagesmaller */
              ]
    },
    covers: {
      title: "Illustrated book covers", meta: "",
      text: [],
      images: [{ src: "media/N322-Heart-the-Lover-Book-Jacket-Mockup.png", size: "h" },
               { src: "media/L320-Vintage-Secret-Garden-Book-Jacket.png", size: "h" }]
    },
    tempo: {
      title: "Tempo/Type", meta: "",
      text: [],
      images: [{ src: "media/W281-clipone-copy.gif", size: "f" }]
    },
    patina: {
      title: "An Ode to Patina", meta: "",
      text: ["This project explore data visualization by investigating how clothes age over time. In this editorial spread, I created moments to engage with data while also making space to see the beauty in how garments age over time."],
      images: [{ src: "media/U325-spread-4.png", size: "f" },
               { src: "media/R325-spread-3.png", size: "f" },
               { src: "media/W325-spread-2.png", size: "f" },
               { src: "media/U322-title.png", size: "f" }]
    },
    motion: {
      title: "5 Motion Poster series", meta: "March 2026",
      text: ["This project explores the contrast between dreams and reality and the often blurry line that exists at their intersection.",
             "Here I use warping typography, blinking effects, and choppy stop motion to reiterate the unfinished, unsettling nature of dreams. I use these effects in tandem with a sturdy sans serif typeface that represents the static nature of reality. The background imagery is meant to seem familiar but just out of reach, coming in and out of focus, representing the complexity of consciousness."],
      images: [{ src: "media/I323-3-275posters.mp4", size: "f" }]
    },
    pomodoro: {
      title: "Restaurant Branding", meta: "November 2025",
      text: ["Pomodoro is a brand identity developed for a fictional Italian restaurant, rooted in warmth, simplicity, and a love of shared meals. The project explores how a cohesive visual system can communicate atmosphere and personality before a customer ever walks through the door.",
             "Throughout the process, I designed a complete suite of brand materials—including the logo, menu, magazine advertisement, business card, and app icon—ensuring consistency across both print and digital touchpoints. The identity balances classic Italian references with a contemporary sensibility, aiming to feel inviting, familiar, and thoughtfully crafted.",
             "To highlight the evolution of the final mark, I’ve included my preliminary logo studies, documenting the iterative design process and showing how early sketches and concepts informed the finished identity."],
      images: [{ src: "media/E321-pomodoro-bigger.png", size: "f" },
               { src: "media/F270-Screenshot-2025-12-17-at-9.50.36PM.png", size: "f" },
               { src: "media/O270-Screenshot-2025-12-17-at-9.51.09PM.png", size: "f" },
               { src: "media/A270-Screenshot-2025-12-17-at-9.51.51PM.png", size: "f" }]
    },
    twinflame: {
      title: "Twin Flame Closet", meta: "",
      text: [],      /* add a short description here, like: ["Your description goes here."] */
      links: [{ text: "Instagram", href: "https://www.instagram.com/twinflamecloset/" },
              { text: "TikTok", href: "https://www.tiktok.com/@twinflame_closet" }],
      images: [{ src: "media/J325-NYC-poster.png", size: "h" },
               { src: "media/V325-TF-more-black.png", size: "h" },
               { src: "media/L325-Tf-poster-Oct17.png", size: "h" },
               { src: "media/S325-december-last.png", size: "h" }]
    },
    calendar27: {
      title: "2027 Calendar", meta: "",
      text: [],      /* add a short description here, like: ["Your description goes here."] */
      images: [{ src: "media/I325-bigger-vsn.gif", size: "f" },
               { src: "media/V326-january.png", size: "h" },
               { src: "media/H326-november.png", size: "h" },
               { src: "media/N326-march.png", size: "h" },
               { src: "media/F326-august.png", size: "h" },
               { src: "media/K326-july.png", size: "h" }
               /* add more images here: a comma after the line above, then { src: "https://freight.cargo.site/...", size: "f" } (f = full width, h = half width) */
              ]
    },
    soundsgood: {
      title: "Sounds Good", meta: "",
      text: [],      /* add a short description here, like: ["Your description goes here."] */
      images: [{ src: "media/Q325-gocard-nobg.png", size: "f" },
               { src: "media/K326-SG-mockup.png", size: "f" }
               /* add more images here: a comma after the line above, then { src: "https://freight.cargo.site/...", size: "f" } (f = full width, h = half width) */
              ]
    },
    woven: {
      title: "WOVEN: app design", meta: "",
      text: [],      /* add a short description here, like: ["Your description goes here."] */
      images: [{ src: "media/Y270-yourelive.png", size: "h" },
               { src: "media/P270-wovenlogo.png", size: "h" },
               { src: "media/E270-homepage.png", size: "h" },
               { src: "media/T270-babaasweater.png", size: "h" },
               { src: "media/N270-Screenshot-2025-12-17-at-5.31.08PM.png", size: "f" },
               { src: "media/W270-profile.png", size: "h" }]
    }
  };

  /* at: places an image freely, so it can sit above the top bar and overlap the logo.
       left or right: distance from that edge, top: distance from the top of the window (use % or px)
       width or height: use vw / vh units, give one and the other follows the image shape
       rot: tilt in degrees (negative = counter-clockwise)
       fit: "contain" shows the whole image uncropped, "cover" fills and crops
       pos: which part of the image stays put when fit leaves spare room, e.g. "50% 0" keeps the top edge in place
       bg: true puts a white panel behind the image
     fit (on a full image): "contain" shows the whole image uncropped, "cover" fills and crops
     shift: moves an image sideways in px (positive = right, negative = left)
     zoom: scales the image (1.1 = 10% bigger)
     rot (outside of "at"): tilts a normal image, in degrees
     clear: true removes the white panel behind the image so it sits over the layer underneath
     crop: (overlay images) trims this many px off every side
     right: (overlay images) puts the visible image this many px from the right edge of the screen
     env: a background "environment" image that fades in behind this project (paste its link). Projects without env just get the plain site color
     envUp: true makes the background also cover the top bar and logo (it never covers the bottom bar)
     envOp: how visible the background is, 0 to 1 (default 0.5 = 50%)
     center: true puts a normal (half-size) image in the middle of the screen instead of the left or right half
     vis: true lets a normal (non-"at") image extend above the top bar instead of being cut off at it
     lift: moves an image up by this many px (use with vis: true to overlap the top bar and logo)
     logo: true keeps your logo showing on top of this image while it is on screen (an image that comes after it still covers the logo)
     An image with an empty src is skipped, so project 15 stays hidden until you paste its link */
  var WORKS = [
    { src: "media/F322-taor-2.gif", alt: "The Feminine Mystic", project: "mystic", center: true, clear: true, env: "media/G325-eye2.png" },
    { src: "media/Y322-Screenshot-2025-12-17-at-2.02.59PM.png", alt: "Editorial Design", project: "editorial", at: { right: "3%", top: "11%", width: "60vw", height: "78vh", fit: "contain", rot: -2 } },
    { src: "media/I322-mockup_2.png", alt: "Newport Folk", mode: "full", project: "newport" },
    { src: "media/U322-Students-AWB_Artboard-1-copy-36.png", alt: "Everytown for Gun Safety", project: "everytown", envUp: true, env: "media/U323-Blog-Image-ATF34-062426.png", at: { left: "16vw", top: "4%", width: "68vw", height: "86vh", fit: "contain" } },
    { src: "media/E326-you-were-in-my-dream.png", alt: "Linger silkscreen print", mode: "overlay", project: "linger", rot: -3, lift: 30, envUp: true, env: "media/F326-garden.png", right: 200, maxw: "calc(100vw - 230px)", maxh: "83vh" },
    { src: "media/K322-webcalgif.gif", alt: "2026 Calendar", project: "calendar", envUp: true, zoom: 1.1, shift: 50, env: "media/Z325-Screenshot-2026-12-02-at-3.39.11PM.png", at: { left: "calc(12% - 100px)", top: "5%", height: "88.6vh", rot: -3 } },
    { src: "media/H322-11-poster-11.png", alt: "Good Company", project: "goodco", clear: true, envUp: true, env: "media/P325-IMG_7778-2-1.mp4", at: { right: "calc(7% + 50px)", top: "calc(3% + 10px)", height: "84vh", rot: 2 } },
    { src: "media/F323-dance2.mp4", alt: "Animations", project: "animations", envUp: true, zoom: 1.1016, env: "media/E326-Screenshot-2026-12-03-at-4.59.png", at: { left: "25vw", top: "46px", width: "50vw", height: "calc(100vh - 132px)", fit: "contain", pos: "50% 0" } },
    { src: "media/O322-4-19version.mp4", alt: "STAX", mode: "full", project: "stax", envUp: true, zoom: 0.9, env: "media/X325-snap-pattern.png", at: { left: "0", top: "36px", width: "100vw", height: "calc(100vh - 36px)", fit: "contain", pos: "50% 0" } },
    { src: "media/N322-Heart-the-Lover-Book-Jacket-Mockup.png", alt: "Illustrated book covers", project: "covers", envUp: true, env: "media/B326-IMG_2715.mp4", shift: 130, rot: 1.5, zoom: 1.2305, clear: true },
    { src: "media/V326-january.png", alt: "2027 Calendar", project: "calendar27", envUp: true, env: "media/K326-IMG_6842.mp4", zoom: 1.12, at: { left: "25vw", top: "84px", width: "50vw", height: "calc(100vh - 132px)", fit: "contain" } },
    { src: "media/R325-spread-3.png", alt: "An Ode to Patina", project: "patina", shift: 50, rot: -8, zoom: 1.2, vis: true, lift: 20 },
    { src: "media/I323-3-275posters.mp4", alt: "5 Motion Poster series", project: "motion", logo: true, at: { left: "2vw", top: "16px", width: "96vw", height: "calc(100vh - 80px)", fit: "contain", bg: true, rot: -2 } },
    { src: "media/E321-pomodoro-bigger.png", alt: "Restaurant Branding", project: "pomodoro", env: "media/T326-pattern2.png", logo: true, at: { right: "4%", top: "6%", width: "66vw" } },
    { src: "media/J325-NYC-poster.png", alt: "Twin Flame Closet", project: "twinflame", clear: true, rot: 8, zoom: 1.15, vis: true, lift: 40, shift: -100, envUp: true, envOp: 0.6, env: "media/X326-flowers.png" },
    { src: "media/Y270-yourelive.png", alt: "WOVEN: app design", project: "woven", clear: true, zoom: 1.1, vis: true },
    { src: "media/W281-clipone-copy.gif", alt: "Tempo/Type", project: "tempo", clear: true, zoom: 1.12 },
    { src: "media/Q325-gocard-nobg.png", alt: "Sounds Good", project: "soundsgood", clear: true, center: true, zoom: 1.3 }
    /* Not assigned to any project yet. To bring one back, add a comma after the line above and paste its line in here:
    { src: "media/P322-Screenshot-2025-12-17-at-9.32.27PM.png", alt: "Screenshot" },
    { src: "media/Z322-homepage.png", alt: "Homepage" },
    { src: "media/L322-Screenshot-2026-10-01-at-3.21.59PM.png", alt: "Screenshot" }
    */
  ];
  var LINK = { text: "About / Contact", href: ABOUT_PATH };
  var BG = "#FFFEF7", FG = "#6b4226", LINE = "rgba(107,66,38,.22)";  /* BG = warm off-white background (change this one color to adjust the whole site); FG = warm brown for all type */
  var FIT = "contain";
  var PAD = "0";
  var OVERLAY_MAX = "78vw 72vh";
