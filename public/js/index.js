function parseTime(timeStr) {
  let parts = timeStr.split(":");
  return +parts[0] * 60 + +parts[1];
}

function parseLrc() {
  let lines = lrcc.split("\n\n");
  let result = [];
  for (var i = 0; i < lines.length; i++) {
    const str = lines[i];
    let parts = str.split("]");
    let timeStr = parts[0].substring(1);
    if (timeStr || parts[1]) {
      const obj = {
        time: parseTime(timeStr),
        text: parts[1],
      };
      // console.log(obj, "===obj=====");
      result.push(obj);
    }
  }
  console.log(result, "===result=====");
  return result;
}

var lyricData = parseLrc();

var doms = {
  audio: document.querySelector("audio"),
  ul: document.querySelector("#lrcList"),
  container: document.querySelector(".lyrics-container"),
};

function findIndex() {
  var curTime = doms.audio.currentTime;
  for (let i = 0; i < lyricData.length; i++) {
    if (curTime < lyricData[i].time) {
      return i - 1;
    }
  }
  return lyricData.length - 1;
}

// 界面
function createLrcElements() {
  var frag = document.createDocumentFragment();
  for (let i = 0; lyricData.length; i++) {
    let li = document.createElement("li");
    li.textContent = lyricData[i].text;
    frag.appendChild(li);
  }
  doms.ul.appendChild(frag);
}

var containerHeight = doms.container.clientHeight;
var liHeight = doms.ul.children[0].clientHeight;
var maxOffset = doms.ul.clientHeight - containerHeight;

function setOffset() {
  var idx = findIndex();
  var offset = idx * liHeight + liHeight / 2 - containerHeight / 2;
  if (offset < 0) {
    offset = 0;
  }
  if (offset > maxOffset) {
    offset = maxOffset;
  }
  doms.ul.transform = `translateY(-${offset}px)`;
  var li = doms.ul.querySelector(".active");

  if (li) {
    li.classList.remove("active");
  }

  li = doms.ul.children[idx];
  if (li) {
    li.classList.add("active");
  }
}

// doms.audio.addEventListener('timeupdate', setOffset);
