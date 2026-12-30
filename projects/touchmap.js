const example=document.querySelector('.map-example');
const stages=example.querySelectorAll('button');
const stepCopy=[example.querySelector('p').textContent,
 'The detected sketch coordinates guide the gripper as it places the corresponding furniture pieces on the physical grid.',
 'The camera locates the blocks by color. The arm collects them, leaving the grid clear for another layout.'];
stages.forEach((button,index)=>button.onclick=()=>{
 example.dataset.stage=index;
 stages.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 example.querySelector('p').textContent=stepCopy[index];
});
