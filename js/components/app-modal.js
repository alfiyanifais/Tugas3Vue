Vue.component('app-modal',{
  template: '<div class="modal-backdrop"><div class="modal"><slot></slot><div style="text-align:right;margin-top:8px"><button @click="$emit(\'close\')">Tutup</button></div></div></div>'
});
