const example=document.querySelector('.map-example');
const stages=example.querySelectorAll('button');
const stepCopy=[example.querySelector('p').textContent,
 'The gripper places blocks in the highlighted cells. From the entrance at B1, the couch is two rows ahead and the desk is to the right.',
 'The camera locates the blocks by color. The arm collects them, leaving the grid clear for another layout.'];
stages.forEach((button,index)=>button.onclick=()=>{
 example.dataset.stage=index;
 stages.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 example.querySelector('p').textContent=stepCopy[index];
});
