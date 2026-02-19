// Q9.Add Item at Beginning of Array 
//Add new message at the beginning using spread.
const messages = ["Hello", "How are you?"]; 
const newMessage = "Good Morning"; 

//solution
const updatedMessages = [newMessage, ...messages];
console.log(messages);
console.log(updatedMessages);
 