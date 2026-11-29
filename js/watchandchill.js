// Level Up Lounge - Watch & Chill

function showVibe(vibe)
{
    var result;

    if (vibe == "hype")
    {
        result =
            "<h3>Your Vibe: High-Energy Action</h3>" +
            "<p>Try watching VALORANT or Rocket League. These games can " +
            "deliver fast plays, big reactions, clutch moments, and exciting " +
            "highlights that are easy to get caught up in.</p>";
    }
    else if (vibe == "strategy")
    {
        result =
            "<h3>Your Vibe: Strategy & Teamwork</h3>" +
            "<p>League of Legends may be a good place to start. Matches " +
            "feature team coordination, map control, objectives, and strategies " +
            "that develop throughout the game.</p>";
    }
    else
    {
        result =
            "<h3>Your Vibe: Chill & Easy to Follow</h3>" +
            "<p>Try Rocket League highlights or tournament replays. The basic " +
            "goal is familiar, matches move quickly, and you can enjoy the action " +
            "without needing to understand every competitive detail.</p>";
    }

    document.getElementById("vibeResult").innerHTML = result;
}