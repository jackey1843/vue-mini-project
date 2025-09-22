import { defineComponent, reactive, ref } from '@vue-mini/core';


defineComponent(() => {
  const greeting = ref('欢迎使用 Vue Mini');
  async function gotolist(){

  await wx.navigateTo({url:"/pages/list/list"})
  }

  const state = reactive({
    num:0,
  })
  function increment(){
    state.num++
  }

  return {
    greeting,
    gotolist,
    state,
    increment
  };
});
