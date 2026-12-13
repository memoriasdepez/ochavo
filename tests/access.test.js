import test from 'node:test';
import assert from 'node:assert/strict';
import {learningAccess} from '../src/access.js';
import {createLoadingProgress} from '../src/loading-progress.js';
const user={uid:'account-a',emailVerified:true,isAnonymous:false};
const base={configured:true,ready:true,user,currentUser:user,owner:user.uid,status:'saved'};
test('an incompatible cloud format never opens a misleading empty course',()=>{
  for(const ready of [true,false])assert.deepEqual(learningAccess({...base,ready,status:'update-required'}),{canLearn:false,mode:'unavailable'});
});
test('only a selected verified registered account can learn, including its offline cache',()=>{
  for(const status of ['saved','saving','offline','error'])assert.equal(learningAccess({...base,status}).canLearn,true);
  for(const change of [{user:null,currentUser:null,owner:null},{currentUser:{...user,isAnonymous:true}},{user:{...user,emailVerified:false},currentUser:{...user,emailVerified:false}},{owner:'account-b'},{currentUser:{...user,uid:'account-b'}},{ready:false},{configured:false},{busy:true},{selecting:true},{pending:true},{status:'deletion-pending'},{status:'storage-error'}])assert.equal(learningAccess({...base,...change}).canLearn,false);
});
test('logout and account switch revoke access before storage finishes switching',()=>{
  assert.equal(learningAccess({...base,currentUser:{...user}}).canLearn,false);
  assert.deepEqual(learningAccess({...base,currentUser:null}),{canLearn:false,mode:'signed-out'});
  assert.equal(learningAccess({...base,currentUser:{...user,uid:'b'},pending:true}).mode,'loading');
  assert.equal(learningAccess({...base,user:null,currentUser:null,owner:null,status:'loading',ready:false}).mode,'loading');
});

test('startup advances only to reached milestones and never delays access or reports a failed load as complete',()=>{
  const bar={value:8},number={},status={},retry={};
  const parts={'progress':bar,'.br-loading-percent':number,'[role="status"]':status,'.br-loading-retry':retry};
  let frame;
  const motion={matches:false};
  const browser={
    matchMedia:()=>motion,performance:{now:()=>0},
    requestAnimationFrame:callback=>{frame=callback;return 1;},
    cancelAnimationFrame:()=>{frame=null;}
  };
  const root={hidden:false,ownerDocument:{defaultView:browser},querySelector:key=>parts[key]};
  const loading=createLoadingProgress(root);
  loading.advance(60,'Comprobando tu sesión…');
  frame(110);
  assert.ok(bar.value>8&&bar.value<60);
  assert.equal(number.textContent,bar.value+' %');
  frame(60000);
  assert.equal(bar.value,60);
  loading.advance(48,'Etapa anterior');
  assert.equal(status.textContent,'Comprobando tu sesión…');
  loading.showAccess('unavailable',false);
  assert.equal(root.hidden,true);
  assert.equal(bar.value,60);
  loading.showAccess('loading',true);
  assert.equal(root.hidden,false);
  assert.equal(retry.hidden,true);
  motion.matches=true;
  loading.advance(75,'Recuperando tu progreso…');
  assert.equal(bar.value,75);
  assert.equal(frame,null);
  motion.matches=false;
  loading.advance(94,'Actualizando tus logros…');
  loading.showAccess('open',false);
  assert.equal(root.hidden,true);
  assert.equal(bar.value,100);
  assert.equal(frame,null);
});
