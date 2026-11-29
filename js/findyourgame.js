// Level Up Lounge - Find Your Game Quiz

function getAnswer(questionName)
{
    var answers;
    var count;

    answers = document.getElementsByName(questionName);

    for (count = 0; count < answers.length; count++)
    {
        if (answers[count].checked)
        {
            return answers[count].value;
        }
    }

    return "";
}


function findGame()
{
    var answer1;
    var answer2;
    var answer3;
    var answer4;

    var valorantScore = 0;
    var leagueScore = 0;
    var rocketScore = 0;

    var result;

    answer1 = getAnswer("question1");
    answer2 = getAnswer("question2");
    answer3 = getAnswer("question3");
    answer4 = getAnswer("question4");


    if (answer1 == "" ||
        answer2 == "" ||
        answer3 == "" ||
        answer4 == "")
    {
        document.getElementById("quizResult").innerHTML =
            "<h3>Almost there!</h3>" +
            "<p>Please answer all four questions before viewing your match.</p>";

        return;
    }


    if (answer1 == "valorant")
    {
        valorantScore = valorantScore + 1;
    }
    else if (answer1 == "league")
    {
        leagueScore = leagueScore + 1;
    }
    else
    {
        rocketScore = rocketScore + 1;
    }


    if (answer2 == "valorant")
    {
        valorantScore = valorantScore + 1;
    }
    else if (answer2 == "league")
    {
        leagueScore = leagueScore + 1;
    }
    else
    {
        rocketScore = rocketScore + 1;
    }


    if (answer3 == "valorant")
    {
        valorantScore = valorantScore + 1;
    }
    else if (answer3 == "league")
    {
        leagueScore = leagueScore + 1;
    }
    else
    {
        rocketScore = rocketScore + 1;
    }


    if (answer4 == "valorant")
    {
        valorantScore = valorantScore + 1;
    }
    else if (answer4 == "league")
    {
        leagueScore = leagueScore + 1;
    }
    else
    {
        rocketScore = rocketScore + 1;
    }


    if (valorantScore >= leagueScore &&
        valorantScore >= rocketScore)
    {
        result =
            "<h3>Your Match: VALORANT</h3>" +
            "<p>You seem to enjoy fast decisions, tactical thinking, " +
            "individual skill, and high-pressure moments. VALORANT combines " +
            "team strategy with precise gameplay, making it a great place " +
            "for you to start exploring esports.</p>";
    }
    else if (leagueScore >= valorantScore &&
             leagueScore >= rocketScore)
    {
        result =
            "<h3>Your Match: League of Legends</h3>" +
            "<p>You enjoy strategy, teamwork, and competition that develops " +
            "over time. League of Legends offers deep team strategy, major " +
            "objectives, and exciting professional competition.</p>";
    }
    else
    {
        result =
            "<h3>Your Match: Rocket League</h3>" +
            "<p>You prefer fast action that is easy to understand and fun " +
            "to watch. Rocket League combines soccer with rocket-powered " +
            "cars, creating quick matches, impressive plays, and nonstop action.</p>";
    }


    document.getElementById("quizResult").innerHTML = result;
}