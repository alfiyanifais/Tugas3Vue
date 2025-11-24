Vue.component('order-form-inner',{
  props:['paket','pengirimanList'],
  template:'#tpl-order',
  data(){ return { selected:'', alamat:'', nama:'', nim:'', ekspedisi:'', paket:this.paket || [], pengirimanListLocal:this.pengirimanList || [] } },
  methods:{
    submit(){
      if(!this.selected || !this.nama) return alert('Lengkapi field');
      alert('Order dibuat. (Demo)\nNama: '+this.nama+'\nPaket: '+this.selected);
      this.nama=''; this.nim=''; this.selected=''; this.ekspedisi='';
    }
  }
});
