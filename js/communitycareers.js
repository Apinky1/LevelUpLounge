const careerSteps = {
    technology: "Volunteer to test headsets, controllers, and network connections before a campus match.",
    broadcasting: "Record one minute of commentary over a replay and explain the play that changed the match.",
    events: "Create a four-team tournament bracket and draft a check-in schedule.",
    coaching: "Review one replay and note how the team responds after losing a round or conceding a goal.",
    community: "Write a short announcement for a campus watch party with the time, location, and joining instructions."
};

const careerForm = document.getElementById("esports-path-form");
const careerInterest = document.getElementById("career-interest");
const careerResult = document.getElementById("career-result");
const careerSubmit = document.getElementById("career-submit");

careerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    careerResult.textContent = careerSteps[careerInterest.value];
});

careerSubmit.disabled = false;