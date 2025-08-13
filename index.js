console.log(`Welcome to My website`);
    let a = Math.floor(Math.random()*20)+1;
    let b = Math.floor(Math.random()*20)+1;
    let k = Math.floor(Math.random()*3)+1;
    let c;
    let cost = 0;
    if(k == 1)
    {
        c = '+';
    }
    else if(k == 2)
    {
        c = '-';
    }
    else if(k == 3)
    {
        c = '*';
    }
    document.getElementById("p1").textContent = a;
    document.getElementById("p2").textContent = b;
    document.getElementById("p3").textContent = c;
document.getElementById("h2").addEventListener("keydown",function(envent)
{
    if(envent.key === "Enter")
    {
        let u = parseInt(this.value);
        console.log(u);
        if(k == 1)
        {
            if(a + b == u)
            {
                cost+=1;
            }
            else
            {
                cost = 0;
                let ctn = document.createElement("div");
                ctn.className = "imge-container";
                let img = document.createElement("img");
                img.src = "https://tse2.mm.bing.net/th/id/OIP.SO99-1LAMYhKjAczApqa8QHaEK?rs=1&pid=ImgDetMain&o=7&rm=3";
                img.alt = "Hình mẫu";
                img.width = 400;
                let btn = document.createElement("button");
                btn.textContent = "x";
                btn.className = "close-btn";
                btn.onclick = function()
                {
                    ctn.remove();
                }
                ctn.appendChild(img);
                ctn.appendChild(btn);
                document.getElementById("imge").appendChild(ctn);
            }
        }
        else if(k == 2)
        {
            if(a - b == u)
            {
                cost+=1;
            }
            else
            {
                cost = 0;
                let ctn = document.createElement("div");
                ctn.className = "imge-container";
                let img = document.createElement("img");
                img.src = "https://tse2.mm.bing.net/th/id/OIP.SO99-1LAMYhKjAczApqa8QHaEK?rs=1&pid=ImgDetMain&o=7&rm=3";
                img.alt = "Hình mẫu";
                img.width = 400;
                let btn = document.createElement("button");
                btn.textContent = "x";
                btn.className = "close-btn";
                btn.onclick = function()
                {
                    ctn.remove();
                }
                ctn.appendChild(img);
                ctn.appendChild(btn);
                document.getElementById("imge").appendChild(ctn);
            }
        }
        else if(k == 3)
        {
            if(a * b == u)
            {
                cost+=1;
            }
            else
            {
                cost = 0;
                let ctn = document.createElement("div");
                ctn.className = "imge-container";
                let img = document.createElement("img");
                img.src = "https://tse2.mm.bing.net/th/id/OIP.SO99-1LAMYhKjAczApqa8QHaEK?rs=1&pid=ImgDetMain&o=7&rm=3";
                img.alt = "Hình mẫu";
                img.width = 400;
                let btn = document.createElement("button");
                btn.textContent = "x";
                btn.className = "close-btn";
                btn.onclick = function()
                {
                    ctn.remove();
                }
                ctn.appendChild(img);
                ctn.appendChild(btn);
                document.getElementById("imge").appendChild(ctn);
            }
        }
        document.getElementById("p5").textContent = cost;
        console.log(`Welcome to My website`);
        a = Math.floor(Math.random()*20)+1;
        b = Math.floor(Math.random()*20)+1;
        k = Math.floor(Math.random()*3)+1;
        if(k == 1)
        {
            c = '+';
        }
        else if(k == 2)
        {
            c = '-';
        }
        else if(k == 3)
        {
            c = '*';
        }
        document.getElementById("p1").textContent = a;
        document.getElementById("p2").textContent = b;
        document.getElementById("p3").textContent = c;
        const nhap = document.getElementById("b1");
     //this is a commen
    }
});