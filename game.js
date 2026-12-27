const message = document.querySelector("#message");
const inventory = document.querySelector("#inventory");
const room = document.querySelector("#room");

const state = {
  seenPainting: false,
  codeKnown: false,
  boxOpen: false,
  hasKey: false,
  escaped: false
};

function say(text) {
  message.textContent = text;
}

function addItem(name) {
  const empty = inventory.querySelector(".empty");
  if (empty) empty.remove();
  const item = document.createElement("li");
  item.textContent = name;
  inventory.append(item);
}

function inspect(object) {
  if (state.escaped) return;

  switch (object) {
    case "painting":
      if (!state.seenPainting) {
        state.seenPainting = true;
        state.codeKnown = true;
        room.classList.add("seen");
        say("The painting is of this room. Same walls. Same furniture. But in the painting, a figure stands behind you. Scratched into the frame are three numbers: 4 - 1 - 7.");
      } else {
        say("The painted figure is gone. You are fairly sure it was there a moment ago.");
      }
      break;

    case "clock":
      say("The clock has stopped at 11:58. Its glass is cold. From somewhere inside it comes a tiny, patient tapping.");
      break;

    case "desk":
      if (!state.codeKnown) {
        say("A heavy desk. A little locked box sits in the middle. Its combination has three wheels. The wood is scratched around the edges.");
      } else if (!state.boxOpen) {
        const answer = window.prompt("The little box has three number wheels. Enter the combination.");
        if (answer === null) return;
        if (answer.replace(/\s/g, "") === "417") {
          state.boxOpen = true;
          state.hasKey = true;
          addItem("Small brass key");
          say("The box clicks open. Inside is a small brass key, still warm. Beneath it, written in fresh ink: YOU TOOK LONG ENOUGH.");
        } else {
          say("The wheels turn with a dry little rasp. Nothing happens. From inside the box, something scratches once.");
        }
      } else {
        say("The box is empty now. The words inside have changed: DON'T LET IT OUT.");
      }
      break;

    case "door":
      if (!state.hasKey) {
        say("The door has no handle, only a keyhole. Something on the other side drags slowly across the floor.");
      } else {
        state.escaped = true;
        room.classList.remove("seen");
        say("The brass key turns. The door opens onto a darkness that smells of rain and fresh air. Behind you, the clock begins to strike. You do not wait to count the chimes. You leave. The door closes by itself.");
        document.querySelector(".door").setAttribute("aria-label", "The door is closed");
        document.querySelector(".room-caption").textContent = "END — FOR NOW";
      }
      break;
  }
}

document.querySelectorAll(".hotspot").forEach((button) => {
  button.addEventListener("click", () => inspect(button.dataset.object));
});
