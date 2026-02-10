// Variables use 

(function () {

  function renderCurlyVariables(root = document.body) {
    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );

    let node;
    while ((node = walker.nextNode())) {
      const text = node.nodeValue;

      if (!text.includes("{")) continue;

      const replaced = text.replace(/\{([\w$]+)\}/g, (match, varName) => {
        if (varName in window) {
          return window[varName];
        }
        return match; // leave untouched if not found
      });

      if (replaced !== text) {
        node.nodeValue = replaced;
      }
    }
  }

  // initial render
  document.addEventListener("DOMContentLoaded", () => {
    renderCurlyVariables();
  });

  // expose for manual re-render if needed
  window.XMiniRender = renderCurlyVariables;

})();


// Form data array

window.xdo = window.xdo || {};

window.xdo._store = window.xdo._store || new WeakMap();

window.xdo.array = function (str) {
  const obj = {};

  str
    .split("\n")
    .map(l => l.trim())
    .filter(Boolean)
    .forEach(line => {
      const match = line.match(/["']?([\w\-]+)["']?\s*=>\s*(.+)/);
      if (!match) return;

      obj[match[1]] = match[2].trim();
    });

  const encoded = btoa(JSON.stringify(obj));
  const ref = { __xdo: encoded };

  this._store.set(ref, true);
  return ref;
};



const XMini = (() => {
  const intervals = new WeakMap();
  const xDoStore = new WeakMap();


  // --- Global helper for selectors ---
  function getElements(el, selector) {
    if (!selector || selector === "this") return [el]; // this element
    selector = selector.trim();
    if (selector.startsWith("."))
      return Array.from(document.querySelectorAll(selector)); // class
    if (selector.startsWith("#")) {
      const e = document.querySelector(selector);
      return e ? [e] : [];
    }
    // fallback, treat as class
    return Array.from(document.querySelectorAll(selector));
  }

  const actions = {
    alert(el, arg) {
      window.alert(arg);
    },

    log(el, arg) {
      console.log(arg);
    },

    error(el, arg) {
      console.error(arg);
    },

     warning(el, arg) {
      console.warning(arg);
    },

    toggle(el, selector) {
      getElements(el, selector).forEach((e) => {
        e.style.display = e.style.display === "none" ? "" : "none";
      });
    },

    show(el, selector) {
      getElements(el, selector).forEach((e) => (e.style.display = ""));
    },

    hide(el, selector) {
      getElements(el, selector).forEach((e) => (e.style.display = "none"));
    },

    css(el, arg) {
      const [sel, rule] = arg.split(":");
      const [prop, value] = rule.split("=");
      getElements(el, sel).forEach((e) => (e.style[prop] = value));
    },

    changeHtml(el, arg) {
      const [sel, content] = arg.split(":");
      getElements(el, sel).forEach((e) => (e.innerHTML = content));
    },

    addHtml(el, arg) {
      const [sel, rule] = arg.split(":");
      const [prop, value] = rule.split("=");

      console.log("df")
      getElements(el, sel).forEach((e) => {
          var previousHtml = e.innerHTML;

         console.log(previousHtml)
        // var [innerOne, newInnerOne] = value.split(".");
        var FetchHtml = document.querySelector(value).innerHTML;

          if(prop == 'start'){
          
          e.innerHTML = previousHtml + FetchHtml;
        
        }
        else{
          e.innerHTML = FetchHtml + previousHtml;

        }

          
        
     

     });
    },
  

    changeText(el, arg) {
  const [sel, contentSel] = arg.split(":")

  const contentEl = document.querySelector(contentSel);
  if (!contentEl) return;

  getElements(el, sel).forEach((e) => {
    const isInputTarget = e.localName === "input";
    const isInputSource = contentEl.localName === "input";

    if (isInputTarget && isInputSource) {
      e.value = contentEl.value;
    } 
    else if (isInputTarget && !isInputSource) {
      e.value = contentEl.innerText;
    } 
    else if (!isInputTarget && isInputSource) {
      e.innerText = contentEl.value;
    } 
    else {
      e.innerText = contentEl.innerText;
    }
  });
}
,

    addClass(el, arg) {
      const [sel, val] = arg.split(":");
      // const [prop, value] = rule.split("=");
      getElements(el, sel).forEach((e) => e.classList.add(val));
    },

     replaceClass(el, arg) {
      const [sel, rule] = arg.split(":");
      const [prop, desire] = rule.split("=");
      
      getElements(el, sel).forEach((e) => (
        
       e.classList.remove(prop),
       e.classList.add(desire)

       
      ));
    },


    removeClass(el, arg) {
      const [sel, val] = arg.split(":");
      // const [prop, value] = rule.split("=");
      getElements(el, sel).forEach((e) => {
       
        e.classList.remove(val);

         if (e.classList.length === 0) {
          e.removeAttribute("class"); // remove class attribute if empty
        }

      });
    },

      setId(el, arg) {
      const [sel, val] = arg.split(":");
      // const [prop, value] = rule.split("=");
      getElements(el, sel).forEach((e) => e.id = val);
    },


      replaceId(el, arg) {
      const [sel, rule] = arg.split(":");
      const [prop, desire] = rule.split("=");
      
      getElements(el, sel).forEach((e) => (
        
       e.id = desire
    

       
      ));
    },


    removeId(el, arg) {
      const [sel, val] = arg.split(":");
      // const [prop, value] = rule.split("=");
      getElements(el, sel).forEach((e) => {
       
        e.id = '';

     
          e.removeAttribute("id"); 
        
        
      });
    },

    



    delay(el, ms) {
      return new Promise((res) => setTimeout(res, Number(ms)));
    },

    repeat(el, arg) {
      const [id, ms] = arg.split(",").map((s) => s.trim());
      if (intervals[id]) clearInterval(intervals[id]);
      const rest = el.__pipelineRest;
      intervals[id] = setInterval(() => run(el, rest), Number(ms));
      return "__BREAK__";
    },

sendData(el, arg) {
  const [endpoint, refName, respName] = arg.split(":").map(s => s.trim());

  if (!/^[\w\-\/]+\.php$/.test(endpoint)) {
    console.error("Invalid PHP endpoint");
    return;
  }

  const ref = window[refName];
  if (!ref || !ref.__xdo) {
    console.error("Invalid xdo array reference");
    return;
  }

  const map = JSON.parse(atob(ref.__xdo));
  const formData = new FormData();

  Object.entries(map).forEach(([name, selector]) => {
    const elTarget =
      selector === "this"
        ? el
        : document.querySelector(selector);

    if (!elTarget) return;

    const value =
      elTarget.value ??
      elTarget.innerText ??
      "";

    formData.append(name, value);
  });

  fetch(endpoint, {
    method: "POST",
    body: formData,
    credentials: "same-origin"
  })
    .then(r => r.text())
    .then(res => {

      // console.log(res)
         getElements(el, respName).forEach((e) => {
       
         if(e.localName == 'input'){
          e.value = res;
         }
         else{
          e.innerText = res;

         }
        
        
      });
    })
    .catch(err => console.error(err));
},

getVariable(variable){
 
}



  };

  function parseActions(str) {
    return str.match(/\w+\([^)]*\)/g) || [];
  }

  async function run(el, command) {
    const steps = parseActions(command);

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      const [, name, arg] = step.match(/(\w+)\((.*)\)/) || [];
      const action = actions[name];
      if (!action) continue;

      const cleanArg = arg?.replace(/^['"]|['"]$/g, "");
      el.__pipelineRest = steps.slice(i + 1).join(" ");
      const result = action(el, cleanArg);
      if (result === "__BREAK__") return;
      if (result instanceof Promise) await result;
    }
  }

 



function init() {
  document.querySelectorAll("[x-do]").forEach((el) => {
    const cmd = el.getAttribute("x-do");   // read the command
    if (!cmd) return;

    xDoStore.set(el, cmd);                 // store it in memory
    el.removeAttribute("x-do");            // remove from DOM
    // el.setAttribute("data-xdo", "hidden"); // optional dummy attribute

    el.addEventListener("click", () => run(el, xDoStore.get(el))); // use stored command
  });

  // Optional: dynamically handle new elements
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((m) => {
      m.addedNodes.forEach((node) => {
        if (node.nodeType === 1 && node.hasAttribute("x-do")) {
          const cmd = node.getAttribute("x-do");
          xDoStore.set(node, cmd);
          node.removeAttribute("x-do");
          // node.setAttribute("data-xdo", "hidden");
          node.addEventListener("click", () => run(node, xDoStore.get(node)));
        }
      });
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });
}


  return { init };
})();




document.addEventListener("DOMContentLoaded", XMini.init);
