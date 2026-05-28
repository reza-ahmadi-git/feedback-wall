//  Constants & DOM References
const MAX_CHAR_LIMIT = 150;
const DATA_URL = "./assets/data/data.json";

const ICON_HEART_EMPTY = "./assets/icons/heart.svg";
const ICON_HEART_FILLED = "./assets/icons/heart2.svg";

const textAreaEl = document.querySelector(".form__textarea");
const charCounterEl = document.querySelector(".counter");
const feedbackFormEl = document.querySelector(".form");
const feedbackListEl = document.querySelector(".feedbacks");
const submitBtnEl = document.querySelector(".submit-btn");
const hashtagListEl = document.querySelector(".hashtags");

//  State
let activeHashtag = null;

//  Character Counter
function updateCharCounter() {
  const charOfTextAreaLeft = MAX_CHAR_LIMIT - textAreaEl.value.length;
  charCounterEl.textContent = charOfTextAreaLeft;
}

textAreaEl.addEventListener("input", updateCharCounter);

// add (valid/invalid) class to form for 2s
function flashFormState(className) {
  feedbackFormEl.classList.add(className);
  setTimeout(() => {
    feedbackFormEl.classList.remove(className);
  }, 2000);
}

// form Component
function handleFormSubmit(event) {
  event.preventDefault();

  const text = textAreaEl.value;
  const isValid = text.includes("#") && text.length >= 5;

  if (!isValid) {
    flashFormState("form--invalid");
    textareaEl.focus();
    return;
  }

  flashFormState("form--valid");

  // get companyName and ...
  const hashtag = text.split(" ").find((word) => word.startsWith("#"));
  const company = hashtag.substring(1);

  const feed = {
    upVoteCount: 0,
    bageLetter: company[0].toUpperCase(),
    name: company,
    bio: text,
    dayAgo: 0,
  };

  renderFeedbackItem(feed);

  // reset form
  textAreaEl.value = "";
  submitBtnEl.blur();
  charCounterEl.textContent = MAX_CHAR_LIMIT;
}

feedbackFormEl.addEventListener("submit", handleFormSubmit);

//  Load Initial Data
fetch(DATA_URL)
  .then((res) => {
    return res.json();
  })
  .then((data) => {
    document.querySelector(".spinner")?.remove();
    data.forEach((feedItem) => {
      renderFeedbackItem(feedItem);
    });
  })
  .catch((err) => {
    feedbackListEl.textContent = `Failed to fetch feedback items. Error message : ${err}`;
  });
function renderFeedbackItem(feedItem) {
  const itemHTML = `
  <li class="feedback">
      <button class="upvote">
        <img class="upvote__icon" src="${ICON_HEART_EMPTY}" alt="heart">
        <span class="upvote__count">${feedItem.upVoteCount}</span>
      </button>
      <section class="feedback__badge">
        <p class="feedback__letter">${feedItem.bageLetter}</p>
      </section>
      <div class="feedback__content">
        <p class="feedback__company">${feedItem.name}</p>
        <p class="feedback__text">${feedItem.bio}</p>
      </div>
      <p class="feedback__date">${feedItem.dayAgo === 0 ? "New" : `${feedItem.dayAgo}d`}</p>
    </li>`;
  feedbackListEl.insertAdjacentHTML("beforeend", itemHTML);
}

//  Feedback List — Click Handler (Upvote & Expand)
function handleFeedbackListClick(event) {
  const target = event.target;
  const upvoteBtnEl = target.closest(".upvote");

  if (upvoteBtnEl) {
    upvoteBtnEl.disabled = true;

    const heartIconEl = upvoteBtnEl.querySelector(".upvote__icon");
    heartIconEl.src = ICON_HEART_FILLED;

    const upvoteCountEl = upvoteBtnEl.querySelector(".upvote__count");
    upvoteCountEl.textContent = Number(upvoteCountEl.textContent) + 1;
  } else {
    //expand/collapse
    target.closest(".feedback").classList.toggle("feedback--expand");
  }
}

feedbackListEl.addEventListener("click", handleFeedbackListClick);

//  Hashtag Filter
function handleHashtagClick(event) {
  const target = event.target;

  if (!target.classList.contains("hashtag")) return;

  const selectedCompany = target.textContent.substring(1).toLowerCase().trim();

  if (activeHashtag === selectedCompany) {
    activeHashtag = null;
    showAllFeedbacks();
    // feedbackListEl.childNodes.forEach((childNode) => {
    //   if (childNode.nodeType === 3) return;
    //   childNode.style.display = "";
    // });
    return;
  }

  activeHashtag = selectedCompany;
  filterFeedbacksByCompany(selectedCompany);

  // feedbackListEl.childNodes.forEach((childNode) => {
  //   if (childNode.nodeType === 3) {
  //     return;
  //   }
  //   const companyNameFromFeedbackItem = childNode
  //     .querySelector(".feedback__company")
  //     .textContent.toLowerCase()
  //     .trim();
  //   if (selectedCompany !== companyNameFromFeedbackItem) {
  //     childNode.style.display = "none";
  //   } else {
  //     childNode.style.display = "";
  //   }
  // });
}

// show all list item
function showAllFeedbacks() {
  feedbackListEl.querySelectorAll(".feedback").forEach((item) => {
    item.style.display = "";
  });
}

function filterFeedbacksByCompany(companyName) {
  feedbackListEl.querySelectorAll(".feedback").forEach((item) => {
    const itemCompany = item
      .querySelector(".feedback__company")
      .textContent.toLowerCase()
      .trim();

    item.style.display = itemCompany === companyName ? "" : "none";
  });
}

hashtagListEl.addEventListener("click", handleHashtagClick);
