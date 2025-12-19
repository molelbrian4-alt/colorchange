   
        function changeRed(){
            document.body.style.backgroundcolor ="red";
        }
           function changeGreen(){
            document.body.style.backgroundcolor ="green";
        }   function changeBlue(){
            document.body.style.backgroundcolor ="blue";
        }  

        function randomchange(){
              const r = math.floor(math.random()*256);
            const b = math.floor(math.random()*256);
             const g = math.floor(math.random()*256);
               document.body.style.backgroundcolor ="rgb(${r},${g},${b})";
        }
    