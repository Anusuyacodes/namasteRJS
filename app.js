
const parent= React.createElement("div", {id: "parent"}, 
    [ React.createElement("div",{id:"child"},
      [React.createElement("h1", {} , "I'm a girl!"), 
      React.createElement("h2", {} , "I'm cu-te-ie!")]
    ),
 React.createElement("div",{id:"child"},
      [React.createElement("h1", {} , "I'm a girl!"), 
      React.createElement("h2", {} , "I'm cu-te-ie!")]
    )]
); 
  


console.log(parent);

const root= ReactDOM.createRoot(document.getElementById("root")); 
       
root.render(parent);                    
    