let random = Math.trunc(Math.random() * 22  + 45  ) ; 
let check = prompt("Siz O'ylagan son shumi , ha/yoq :   "  +   random ,)

while (check == "yoq") {
    random = Math.trunc(Math.random() * 22  + 45  ) ;
    check = prompt("Siz O'ylagan son shumi, ha/yoq  :   "  +   random ,)   
      if (check === "ha") {
    break; 
  }

}



