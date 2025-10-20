import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const divChr = [",", "/", ":"];
    let numbers;
    let input = await Console.readLineAsync();
    console.log(input);

    if (input.startsWith("//")) {
      const parts = input.split(/\\n/);
      const customDiv = parts[0].replace("//", ""); // ";"
      for (let i = 0; i < customDiv.length; i++) {
        divChr.push(customDiv[i]);
      }
      numbers = [parts[1]];
    } else {
      numbers = [input];
    }
  }
}

export default App;
