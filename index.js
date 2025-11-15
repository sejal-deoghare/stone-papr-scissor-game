function play(userchoice) {
    const choice = ["rock", "paper", "scissors"];
    const compchoice = choice[Math.floor(Math.random() * 3)];

    let result = "";
    if (userchoice === compchoice) {
        result = " its tie";
    }

    else if (
        (userchoice === "rock" && compchoice === "scissors") ||
        (userchoice === "paper" && compchoice === "rock") ||
        (userchoice === "scissors" && compchoice === "paper")
    ) {
        result = "you win";

    } else {
        result = "you lose";
    }


    document.getElementById("result").innerText =
        `You: ${userchoice} | Comp: ${compchoice} → ${result}`;


}
