Vue.component('status-badge',{
  props:['qty','safety','catatan'],
  template: '<div @mouseenter="hover=true" @mouseleave="hover=false">' +
            '<span :class="statusClass">{{label}}</span>' +
            '<div v-if="hover" class="tooltip" v-html="catatan"></div>' +
            '</div>',
  data(){return {hover:false}},
  computed:{
    label(){ if(this.qty==0) return 'Kosong'; if(this.qty< this.safety) return 'Menipis'; return 'Aman' },
    statusClass(){ if(this.qty==0) return "status-kosong"; if(this.qty< this.safety) return "status-menipis"; return "status-aman" }
  }
});
