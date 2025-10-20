class App {
  async run() {// 9번 기능
    const inputString = await Console.readLineAsync("덧셈할 문자열을 입력해 주세요.\n");
    
    try {
        const result = this.add(inputString);
        
        // 10번 기능
        Console.print(`결과 : ${result}`);
        
    } catch (error) {
        // 예외 처리 (7, 8번 기능)
        Console.print(error.message); 
    }
  }
  add(text) {
    // 1번 기능
    if (text === null || text === undefined || text.length === 0) {
        return 0;
    }

    // --- 여기에 2번부터 8번까지 ---

    return 0; // (임시 반환)
    }
}

export default App;
