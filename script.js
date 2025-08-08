// var x="hello world!";
// var message="in global";
// console.log("golbal:message= " + message);
// var a=function (){
// var message="inside a";
// console.log("a:message = " + message);
// b();
// }
// a();
// function b(){
//     console.log("b:message= " + message);
// }
var helloSpeaker = {
    speak: function(name) {
        console.log("Hello " + name);
    }
};

var byeSpeaker = {
    speak: function(name) {
        console.log("Good Bye " + name);
    }
};
var names=["john","ali" ,"jane" ,"sara","yakoov","jason","paul","frank"];
for(var i=0;i<8;i++){
    var character=names[i];

if(character[0]=="j"){
    byeSpeaker.speak(character);
}
else{
helloSpeaker.speak(character);
}
    }


