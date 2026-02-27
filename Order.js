let currentState = welcoming;

export function handleInput(sInput) {
  return currentState(sInput);
}

export function clearInput(){
  currentState = welcoming;  
}

function welcoming() {
  let aReturn = [];
  currentState = reserving;
  aReturn.push("Welcome to Coffee Shop.");
  aReturn.push("Would you like to place an order?");
  return aReturn;
}

function reserving(sInput) {
  let aReturn = [];
  currentState = welcoming
  if (sInput.toLowerCase().startsWith('y')) {
    aReturn.push(`Awesome! it will be ready soon.);
  } else {
    aReturn.push("Come back another day for a drink!");
    aReturn.push("Maybe next time");
  }
  return aReturn;
}

