console.log('checking')
//   // Access global ROUTES safely
//   const routes = window.ROUTES;

//   if (!routes) {
//     console.error("ROUTES is not defined!");
//     return;
//   }

//   // Example: get the page for /about
//   const aboutPage = routes["/about"].page;
//   console.log("About page:", aboutPage);

//   // Example: go function
//   window.go = function(path) {
//     if (!routes[path]) {
//       console.error("Route not found:", path);
//       return;
//     }

//     const route = routes[path];
//     const target = document.querySelector(route.target);
//     if (!target) return;

//     fetch(route.page)
//       .then(r => r.text())
//       .then(html => target.innerHTML = html)
//       .catch(err => console.error(err));
//   };
// })();


// Variables use 
// for (const path in ROUTES) {

//   const allpaths = path;
//   const allpages = ROUTES[path].page;
//   const allTargets = ROUTES[path].target;

//   // console.log("Path:", path);                 // Prints "/", "/about", "/profile"
//   // console.log("Page:", ROUTES[path].page);    // Prints the page value
//   // console.log("Target:", ROUTES[path].target);// Prints the target value
// }


// document.addEventListener("DOMContentLoaded", () => {
//   const currentPath = window.location.pathname;


// // Get only the last segment
// const lastPath = "/" + currentPath.split("/").filter(Boolean).pop();

// // console.log('last path' + lastPath)



//   // Loop through ROUTES
//   for (const path in ROUTES) {
//     var route = path;
//     var page = ROUTES[path].page;
//     var targetSelector = ROUTES[path].target;

//     // Debugging: print values
//     console.log("Pathchecks:", path);
//     console.log("Page:", page);
//     console.log("Target:", targetSelector);

//     // If current URL matches this path
//     if (lastPath === path) {
//       const targetEl = document.querySelector(targetSelector);
//       if (!targetEl) continue;

//       // Fetch the page dynamically
//       fetch(page)
//         .then(response => {
//           if (!response.ok) throw new Error("Network response not ok");
//           return response.text();
//         })
//         .then(html => {
//           targetEl.innerHTML = html;
//         })
//         .catch(err => console.error("Fetch error:", err));

//       break; // stop loop once matched
//     }
//   }
// });




function loadRoute() {
  const currentPath = window.location.pathname;

  console.log("Current path:", currentPath);

  let matched = false;

  for (const path in ROUTES) {
    const { page, target: targetSelector } = ROUTES[path];

    // If current URL ends with this route path
    if (currentPath === path || currentPath.endsWith(path)) {
      const targetEl = document.querySelector(targetSelector);
      if (!targetEl) return;

      fetch(page)
        .then(response => {
          if (!response.ok) throw new Error("Network response not ok");
          return response.text();
        })
        .then(html => {
          targetEl.innerHTML = html;
        })
        .catch(err => console.error("Fetch error:", err));

      matched = true;
      break;
    }
  }

  // If no route matched, default to "/"
  if (!matched) {

    if (path[path.length - 1] === "/") {
    // console.log("End me '/' hai");
    
    // optional: aur check karna ke end ke '/' ke baad kuch aur nahi
    if (path.split("/").filter(Boolean).length === 1) {

      const defaultRoute = Object.entries(ROUTES).find(([path, info]) => info.default);

if (defaultRoute) {
    const [path, info] = defaultRoute;
    const newpath = path.replace(/^\/+/, "");

    let newva = window.location + newpath
    console.log(newva)
    window.location.href = newva;
} else {
    console.log("No default route found");
}


      // console.log(ROUTES['default'])
      // window.location.href = 
        // console.log("End ke '/' ke baad kuch nahi hai");
    }
} else {
 console.log('404');

const notfoundRoute = ROUTES['404'];
const notfoundRoutePage = notfoundRoute.page;
const notfoundRouteTarget = document.querySelector(notfoundRoute.target);

console.log(notfoundRoutePage);

if (!notfoundRouteTarget) {
  console.error("404 target element not found");
  return;
}

fetch(notfoundRoutePage)
  .then(response => {
    if (!response.ok) throw new Error("Network response not ok");
    return response.text();
  })
  .then(html => {
    notfoundRouteTarget.innerHTML = html;
  })
  .catch(err => console.error("Fetch error:", err));

  
}
    

  //   const rootEl = document.querySelector(ROUTES["/"].target);
  //   if (!rootEl) return;

  //   fetch('404.html')
  //     .then(response => response.text())
  //     .then(html => (rootEl.innerHTML = html))
  //     .catch(err => console.error("Fetch error:", err));
  // }
}

}

// Run on initial load
document.addEventListener("DOMContentLoaded", loadRoute);

// Run on back/forward navigation
window.addEventListener("popstate", loadRoute);




// Wait for DOM ready
// console.log(ROUTE)
// document.addEventListener("DOMContentLoaded", () => {
//   const path = window.location.pathname;   // current URL path
//   const route = ROUTES[path];       // get route config


//   if (!route) return; // No route defined, do nothing

//   const targetEl = document.querySelector(route.target);
//   if (!targetEl) return;

//   // Fetch the page automatically
//   fetch(route.page)
//     .then(response => {
//       if (!response.ok) throw new Error("Network response was not ok");
//       return response.text();
//     })
//     .then(html => {
//       targetEl.innerHTML = html; // insert HTML
//     })
//     .catch(err => console.error("Routing fetch error:", err));
// });


// current route
const path = window.location.pathname;

// route config
// const route = ROUTES[path];

// if (route) {
//   console.log(route.page);    // "about.html"
//   console.log(route.target);  // "#dynamic"
// }



console.log(window.l)
if(window.location.pathname == 'http://localhost/newjs/about'){
  fetch('about.html')
     .then(response => {
         if (!response.ok) {
             throw new Error('Network response was not ok');
         }
         return response.text(); // Or response.json() if the response is JSON
     })
     .then(data => {
    //  history.pushState({ page: link }, link, link)
    //  localStorage.setItem('location', link);


      document.querySelector('#dynamic').innerHTML = data;

        //  document.querySelector('.home').classList.remove('menu_active');
        //  document.querySelector('.profile').classList.add('menu_active');
 
        //  setTimeout(() => {
        //      document.querySelector('.loading_bar').style.width = '100%';
        //      document.querySelector('.messages').innerHTML = data;
        //      document.querySelector('.loading_bar').style.visibility = 'hidden';
 
        //      setTimeout(() => {
        //          document.querySelector('.loading_bar').style.width = '0%';
 
        //      }, 400);
        //  }, 300);
 
 
 
     })
     .catch(error => {
         console.error('There was a problem with the fetch operation:', error);
     })
}
//    navigate(el, arg){

   
//       const [link, page, selector] = arg.split(":");
      
//       // console.log("link" + link)
//       // console.log("page" + page)
//       // console.log("selecselector" +selector)
//       getElements(el, selector).forEach((e) => (

//           // console.log(e);
    


     
    

      
//       )); 

 
 
// //  showLoading()

 
 
//     }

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

    

     navigate(el, arg) {
    // Extract project name from current URL
    const projectName = '/' + window.location.pathname.split('/').filter(Boolean)[0];

    // Use projectName + arg to get the route, if needed
    // For now we just use arg directly
    const routeData = ROUTES[arg];
    if (!routeData) {
        const notfoundRoute = ROUTES['404'];
const notfoundRoutePage = notfoundRoute.page;
const notfoundRouteTarget = document.querySelector(notfoundRoute.target);

console.log(notfoundRoutePage);

if (!notfoundRouteTarget) {
  console.error("404 target element not found");
  return;
}

fetch(notfoundRoutePage)
  .then(response => {
    if (!response.ok) throw new Error("Network response not ok");
    return response.text();
  })
  .then(html => {
    notfoundRouteTarget.innerHTML = html;

     history.pushState({ page: '404' }, 404, projectName + arg);
  })
  .catch(err => console.error("Fetch error:", err));



  
  return
    }

    const routePage = routeData.page;
    const routeTarget = routeData.target;

    const projectNa = projectName + arg
    if(window.location.pathname !== projectNa){
       fetch(routePage)
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.text();
        })
        .then(data => {
            // Update history: pushState with /projectname/arg
            history.pushState({ page: arg }, arg, projectName + arg);

            // Inject HTML into the target element
            document.querySelector(routeTarget).innerHTML = data;
        })
        .catch(error => {
            console.error('Fetch error:', error);
        });
    }
   
}


     
  
 
 
    }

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

