(() => {
  const root = document.getElementById("garden-cast-quiz");
  const scene = document.getElementById("garden-scene");
  const introScreen = document.getElementById("intro-screen");
  const questionScreen = document.getElementById("question-screen");
  const resultScreen = document.getElementById("result-screen");
  const answerTemplate = document.getElementById("answer-template");
  const answerList = questionScreen.querySelector(".choices");
  const questionArt = questionScreen.querySelector(".question-art");
  const brandLogo = root.querySelector(".brand");
  const canvas = resultScreen.querySelector("canvas");
  const share = document.getElementById("share-result");
  const status = resultScreen.querySelector(".share-status");
  const download = resultScreen.querySelector(".download");
  const cast = [
    [
      "Snail",
      ["Down-to-earth", "Level-headed"],
      "You might not stand out a whole lot on first glance, but you just like the simple things in life. When everyone's panicking, you're already saving the day, and when push comes to shove, and when people need a hand you're there for them.",
      "Slow and steady wins the race, but a bit of extra oomph never hurts.",
    ],
    [
      "Ladybug",
      ["Dramatic", "Passionate", "Outgoing"],
      "You believe every day should be lived to the fullest and loudest. Of course, you cheer just as loudly for your friends, especially the ones who hate making a fuss.",
      "Seize the day!",
    ],
    [
      "Bee",
      ["Confident", "Hardworking"],
      "Initiative is one of your greatest strengths, and you'd much rather get something done now than have to worry about it later. You are dependable, driven, and don't back down from a challenge.",
      "We can do it!",
    ],
    [
      "Mole",
      ["Shy", "Humble", "Introverted"],
      "You might hide underground most of the time, but you show that everyone deserves love and that you have to dig deep for the most treasured relationships.",
      "Happiness is some quality time with your loved ones and some time alone to grow yourself.",
    ],
    [
      "Worm",
      ["Knowledgeable", "Terminally online", "Brainrotted"],
      "You're the kind of person to have 500 favorited GIFs on Discord that you can pull out at a moment's notice, and watching every video essay ever has given you loads of useless trivia you can share with people. More power to you!",
      "*feels the aura*",
    ],
    [
      "Hedgehog",
      ["Fearless", "Compulsive gambler"],
      "There's nothing more exciting than uncertainty. You go all-in on what you care about. All risk gets to do is ride in the backseat.",
      "Wanna bet?",
    ],
  ];
  const questions = [
    {
      prompt: "What do you do on a free weekend afternoon?",
      image: "free-afternoon-question.png",
      answers: [
        {
          species: "Worm",
          text: "Doomscroll and catch up on the discourse lmfao",
        },
        {
          species: "Snail",
          text: "People-watch at the park.",
        },
        {
          species: "Bee",
          text: "Get the house clean and tidy before I forget.",
        },
        {
          species: "Hedgehog",
          text: "Get the group chat together for a quick poker game.",
        },
        {
          species: "Mole",
          text: "Chill at home with a very sleepy cat.",
        },
        {
          species: "Ladybug",
          text: "Night on the town!",
        },
      ],
    },
    {
      prompt: "Someone outbids you by one gold. What do you say?",
      image: "bidding-question.png",
      answers: [
        {
          species: "Ladybug",
          text: "No way!",
        },
        {
          species: "Hedgehog",
          text: "I'm due to win next time.",
        },
        {
          species: "Mole",
          text: "Stay silent and grimace.",
        },
        {
          species: "Bee",
          text: "Shoot, I should've bid even higher!",
        },
        {
          species: "Worm",
          text: "mods can we ban this guy",
        },
        {
          species: "Snail",
          text: "Well played.",
        },
      ],
    },
    {
      prompt: "Your friends give you a tiny plot of land. What do you plant?",
      image: "Garden-pot-question-img.png",
      answers: [
        {
          species: "Hedgehog",
          text: "It's time to find out what seeds have been sitting in my drawer!",
        },
        {
          species: "Bee",
          text: "Crop rotation cycle! Keeps the soil good and the plants wonderful even if it's extra work.",
        },
        {
          species: "Snail",
          text: "Onions! I love cooking with onions.",
        },
        {
          species: "Worm",
          text: "Rafflesias for shock value.",
        },
        {
          species: "Ladybug",
          text: "Sunflowers tall enough to see from a mile away!",
        },
        {
          species: "Mole",
          text: "A nice, secluded flower garden will do.",
        },
      ],
    },
    {
      prompt: "Your garden won an award! What's the best part?",
      image: "award-winning-question.png",
      answers: [
        {
          species: "Bee",
          text: "Seeing all my hard work pay off.",
        },
        {
          species: "Mole",
          text: "The little handwritten note from the judge.",
        },
        {
          species: "Worm",
          text: "Seeing that I scored 67 points total to win.",
        },
        {
          species: "Ladybug",
          text: "The glory!",
        },
        {
          species: "Snail",
          text: "Getting to eat the winning produce for dinner.",
        },
        {
          species: "Hedgehog",
          text: "Finding out there was a huge bet on me getting 2nd.",
        },
      ],
    },
    {
      prompt:
        "It starts pouring halfway through your friend group's picnic. What do you do next?",
      image: "rain-question.png",
      answers: [
        {
          species: "Snail",
          text: "Share my umbrella with my friends!",
        },
        {
          species: "Worm",
          text: "Convince everyone to eat all of the food before it gets wet.",
        },
        {
          species: "Ladybug",
          text: "The rain's nice! Let's keep eating.",
        },
        {
          species: "Mole",
          text: "We can eat at home. The sandwiches are still fine!",
        },
        {
          species: "Hedgehog",
          text: "Keep eating! It's only a drizzle for now.",
        },
        {
          species: "Bee",
          text: "Get out the pocket umbrella over all the food in record time.",
        },
      ],
    },
    {
      prompt: "It's 2 AM. Whatcha doin?",
      image: "2-am-question.png",
      answers: [
        {
          species: "Mole",
          text: "Reading one more chapter under the covers.",
        },
        {
          species: "Hedgehog",
          text: "Playing one more run of a roguelike deckbuilder.",
        },
        {
          species: "Bee",
          text: "Finishing my tasks! If it's this late, I'm pretty behind on everything.",
        },
        {
          species: "Ladybug",
          text: "Dreaming of how I'll make tomorrow glorious!",
        },
        {
          species: "Worm",
          text: "Watching the riveting story of how the tulip market crash led to the marked rise of celebrity casting in superhero movies!",
        },
        {
          species: "Snail",
          text: "Nothing. I'm too tired to stay up THAT late!",
        },
      ],
    },
    {
      prompt: "What's a moment your friends will always remember about you?",
      image: "memory-friends-question.png",
      answers: [
        {
          species: "Hedgehog",
          text: "How I went all-in on a snail race and came out victorious.",
        },
        {
          species: "Snail",
          text: "How I got a tractor running with a shoelace.",
        },
        {
          species: "Worm",
          text: "My world record game speedruns!",
        },
        {
          species: "Mole",
          text: "The little handmade portraits I gifted everyone.",
        },
        {
          species: "Bee",
          text: "How we broke the harvest record this year!",
        },
        {
          species: "Ladybug",
          text: "My performance as the lead of the local Shakespeare production!",
        },
      ],
    },
  ];
  const tieBreaker = {
    prompt: "One last question! Which do you value the most?",
    image: "tiebreaker-question.png",
    answers: [
      {
        species: "Snail",
        text: "A quiet morning with nowhere to be",
      },
      {
        species: "Ladybug",
        text: "A cheering crowd!",
      },
      {
        species: "Bee",
        text: "Beating an impossible challenge",
      },
      {
        species: "Mole",
        text: "A secret spot reserved only for my closest friends.",
      },
      {
        species: "Worm",
        text: "Never being bored",
      },
      {
        species: "Hedgehog",
        text: "How unpredictable and exciting life is",
      },
    ],
  };
  const speciesIndex = new Map(cast.map(([name], index) => [name, index]));
  const portraits = [
    "Snale-smile.png",
    "Ladybug-smile.png",
    "Bee-smile.png",
    "Mole-happy.png",
    "Earthworm-smile.png",
    "Hedgehog-happy.png",
  ];
  const neutralSprites = new Map(
    Array.from(introScreen.querySelectorAll("img[data-species]"), (image) => [
      image.dataset.species,
      image,
    ]),
  );
  const imagePath = "assets/";
  const nextQuestionArt = new Image();
  nextQuestionArt.src = imagePath + questions[0].image;
  let picks = [],
    choice = null,
    started = false,
    moving = false;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function scores() {
    return cast.map(
      (_, index) => picks.filter((pick) => pick === index).length,
    );
  }
  function leaders() {
    const tally = scores();
    const highest = Math.max(...tally);
    return tally.flatMap((score, index) => (score === highest ? [index] : []));
  }
  function winner() {
    if (picks.length !== questions.length) return null;
    const tied = leaders();
    return tied.length === 1 ? tied[0] : choice;
  }
  async function advance(change, direction = 1, selected) {
    if (moving) return;
    moving = true;
    if (selected) selected.setAttribute("aria-pressed", "true");
    const slide = !reducedMotion.matches && typeof scene.animate === "function";
    let fadeOut;
    if (slide) {
      fadeOut = scene.animate(
        [
          { opacity: 1, transform: "translateX(0)" },
          {
            opacity: 0,
            transform: "translateX(" + -14 * direction + "px)",
          },
        ],
        { duration: 155, easing: "ease-in", fill: "forwards" },
      );
      await fadeOut.finished;
    }
    change();
    const screen = draw();
    screen.querySelector("h2, button").focus({ preventScroll: true });
    window.scrollTo(0, 0);
    if (fadeOut) {
      if (screen === questionScreen) {
        await questionArt.decode().catch(() => {});
      }
      const fadeIn = scene.animate(
        [
          {
            opacity: 0,
            transform: "translateX(" + 18 * direction + "px)",
          },
          { opacity: 1, transform: "translateX(0)" },
        ],
        { duration: 240, easing: "cubic-bezier(.22,1,.36,1)" },
      );
      fadeOut.cancel();
      await fadeIn.finished;
    }
    moving = false;
  }

  function drawQuestion() {
    const index = picks.length;
    const extra = index === questions.length;
    const question = extra ? tieBreaker : questions[index];
    questionArt.src = imagePath + question.image;
    if (!extra) {
      const nextQuestion = questions[index + 1] ?? tieBreaker;
      nextQuestionArt.src = imagePath + nextQuestion.image;
    }
    questionScreen.querySelector(".question-count").textContent = extra
      ? "Tie-breaker"
      : "Q " + (index + 1) + "/" + questions.length;
    questionScreen.querySelector("h2").textContent = question.prompt;
    const tiedSpecies = extra ? leaders() : [];
    answerList.replaceChildren();
    for (const { species, text } of question.answers) {
      const scoreIndex = speciesIndex.get(species);
      if (extra && !tiedSpecies.includes(scoreIndex)) continue;
      const answer = answerTemplate.content.firstElementChild.cloneNode(true);
      answer.querySelector("span").textContent = text;
      answer.addEventListener("click", () =>
        advance(
          () => {
            if (extra) choice = scoreIndex;
            else picks.push(scoreIndex);
          },
          1,
          answer,
        ),
      );
      answerList.append(answer);
    }
  }

  function wrapText(ctx, text, width) {
    const lines = [];
    let line = "";
    for (const word of text.split(" ")) {
      const next = line ? line + " " + word : word;
      if (line && ctx.measureText(next).width > width) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
    return lines;
  }
  const percentFormat = new Intl.NumberFormat("en", {
    style: "percent",
    maximumFractionDigits: 1,
  });

  async function paintCard(match, distribution, run) {
    const [name, traits, description, quote] = cast[match];
    const mascot = new Image();
    mascot.src = imagePath + portraits[match];
    const icons = cast.map(([name]) => neutralSprites.get(name));
    await Promise.all([
      document.fonts.load("22px Jua").catch(() => {}),
      brandLogo.decode(),
      mascot.decode(),
      ...icons.map((image) => image.decode()),
    ]);
    if (picks !== run) return;
    const palette = getComputedStyle(canvas);
    const color = (name) => palette.getPropertyValue("--" + name).trim();
    const ctx = canvas.getContext("2d");

    ctx.font = "21px Jua, sans-serif";
    const traitLines = wrapText(ctx, traits.join("  ★  "), 528);
    const descriptionLines = wrapText(ctx, description, 316);
    const headerExtra = (traitLines.length - 1) * 25;
    const descriptionTop = 156 + headerExtra;
    const descriptionBottom =
      descriptionTop +
      (descriptionLines.length - 1) * 26 +
      ctx.measureText(descriptionLines.at(-1)).actualBoundingBoxDescent;

    ctx.font = "17px Jua, sans-serif";
    const quoteLines = wrapText(ctx, quote, 164);
    const lineHeight = 19;
    const ascent = ctx.measureText(quoteLines[0]).actualBoundingBoxAscent;
    const descent = ctx.measureText(quoteLines.at(-1)).actualBoundingBoxDescent;
    const quoteHeight = ascent + (quoteLines.length - 1) * lineHeight + descent;
    const bubbleTop = 139 + headerExtra;
    const bubbleBottom = bubbleTop + Math.max(69, quoteHeight + 24);
    const mascotBottom = bubbleBottom + 101;
    const divider = Math.max(mascotBottom + 9, descriptionBottom + 19);
    const cardHeight = divider + 26 + 32 * Math.ceil(distribution.length / 3);

    canvas.height = Math.ceil(cardHeight * 2);
    ctx.scale(2, 2);
    ctx.fillStyle = color("panel");
    ctx.strokeStyle = color("panel-edge");
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(2, 2, 576, cardHeight - 4, 16);
    ctx.fill();
    ctx.stroke();

    const logoWidth = 126;
    const logoHeight =
      logoWidth * (brandLogo.naturalHeight / brandLogo.naturalWidth);
    ctx.drawImage(
      brandLogo,
      canvas.width / 2 - logoWidth - 20,
      16,
      logoWidth,
      logoHeight,
    );

    ctx.fillStyle = color("ink");
    ctx.textAlign = "center";
    ctx.font = "22px Jua, sans-serif";
    ctx.fillText("You are a…", 290, 34);
    ctx.font = "42px Jua, sans-serif";
    ctx.fillText(name.toUpperCase() + "!", 290, 78);
    ctx.font = "21px Jua, sans-serif";
    ctx.fillStyle = color("result-accent");
    traitLines.forEach((line, index) => {
      ctx.fillText(line, 290, 109 + index * 25, 528);
    });

    ctx.fillStyle = color("white");
    ctx.strokeStyle = color("panel-edge");
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(36, bubbleTop);
    ctx.lineTo(204, bubbleTop);
    ctx.quadraticCurveTo(213, bubbleTop, 213, bubbleTop + 9);
    ctx.lineTo(213, bubbleBottom - 9);
    ctx.quadraticCurveTo(213, bubbleBottom, 204, bubbleBottom);
    ctx.lineTo(200, bubbleBottom);
    ctx.bezierCurveTo(
      205,
      bubbleBottom + 18,
      205,
      bubbleBottom + 39,
      194,
      bubbleBottom + 55,
    );
    ctx.bezierCurveTo(
      199,
      bubbleBottom + 37,
      194,
      bubbleBottom + 10,
      183,
      bubbleBottom,
    );
    ctx.lineTo(36, bubbleBottom);
    ctx.quadraticCurveTo(27, bubbleBottom, 27, bubbleBottom - 9);
    ctx.lineTo(27, bubbleTop + 9);
    ctx.quadraticCurveTo(27, bubbleTop, 36, bubbleTop);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color("ink");
    ctx.font = "17px Jua, sans-serif";
    const firstBaseline = (bubbleTop + bubbleBottom - quoteHeight) / 2 + ascent;
    quoteLines.forEach((line, index) => {
      ctx.fillText(line, 120, firstBaseline + index * lineHeight, 164);
    });
    const scale = Math.min(174 / mascot.width, 98 / mascot.height);
    const width = mascot.width * scale,
      height = mascot.height * scale;
    ctx.drawImage(
      mascot,
      106 - width / 2,
      mascotBottom - height,
      width,
      height,
    );
    ctx.textAlign = "left";
    ctx.font = "21px Jua, sans-serif";
    descriptionLines.forEach((line, index) => {
      ctx.fillText(line, 236, descriptionTop + index * 26, 316);
    });

    ctx.fillStyle = color("result-divider");
    ctx.fillRect(26, divider, 528, 2);
    ctx.font = "19px Jua, sans-serif";
    distribution.forEach((percent, index) => {
      const x = 30 + 182 * (index % 3);
      const y = divider + 35 + 32 * Math.floor(index / 3);
      const icon = icons[index];
      const scale = Math.min(36 / icon.width, 27 / icon.height);
      const width = icon.width * scale;
      const height = icon.height * scale;
      ctx.drawImage(
        icon,
        x + (36 - width) / 2,
        y - 6 - height / 2,
        width,
        height,
      );
      ctx.fillStyle = color("ink");
      ctx.fillText(cast[index][0] + " " + percent, x + 43, y);
    });
  }
  async function shareCard(name, run) {
    const png = new Promise((resolve) => {
      try {
        canvas.toBlob(resolve, "image/png");
      } catch {
        resolve(null);
      }
    });
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": png }),
      ]);
      if (picks === run) status.textContent = "Card copied!";
    } catch {
      const blob = await png;
      if (picks !== run) return;
      if (!blob) {
        status.textContent = "The card could not be exported :(";
        return;
      }
      if (download.href) URL.revokeObjectURL(download.href);
      download.href = URL.createObjectURL(blob);
      download.download = "gambit-gardens-" + name.toLowerCase() + ".png";
      download.hidden = false;
      status.textContent = "Clipboard unavailable.";
    }
  }
  function drawResult(match) {
    const [name, traits, description, quote] = cast[match];
    const distribution = scores().map((count) =>
      percentFormat.format(count / questions.length),
    );
    resultScreen.querySelector("h2").textContent = "You are a " + name + "!";
    resultScreen.querySelector("p.sr-only").textContent = [
      traits.join(", "),
      quote,
      description,
      ...distribution.map((percent, index) => cast[index][0] + " " + percent),
    ].join(". ");
    share.disabled = true;
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    const run = picks;
    paintCard(match, distribution, run)
      .then(() => {
        if (picks === run) share.disabled = false;
      })
      .catch(() => {
        if (picks !== run) return;
        status.hidden = false;
        status.textContent = "The result artwork could not be loaded :(";
      });
  }

  function draw() {
    const match = winner();
    introScreen.hidden = started;
    questionScreen.hidden = !started || match !== null;
    resultScreen.hidden = match === null;
    if (!started) {
      root.dataset.screen = "intro";
      return introScreen;
    }
    if (match === null) {
      root.dataset.screen = "question";
      drawQuestion();
      return questionScreen;
    }
    root.dataset.screen = "result";
    drawResult(match);
    return resultScreen;
  }

  document.getElementById("begin-quiz").addEventListener("click", () =>
    advance(() => {
      started = true;
    }),
  );
  document.getElementById("previous-question").addEventListener("click", () =>
    advance(() => {
      if (picks.length) picks.pop();
      else started = false;
    }, -1),
  );
  share.addEventListener("click", async () => {
    const match = winner();
    if (match === null) return;
    const run = picks;
    share.disabled = true;
    status.hidden = false;
    await shareCard(cast[match][0], run);
    if (picks === run) share.disabled = false;
  });
  document.getElementById("restart-quiz").addEventListener("click", () =>
    advance(() => {
      if (download.href) URL.revokeObjectURL(download.href);
      download.removeAttribute("href");
      download.hidden = true;
      status.hidden = true;
      status.textContent = "";
      picks = [];
      choice = null;
      started = false;
    }, -1),
  );
})();
