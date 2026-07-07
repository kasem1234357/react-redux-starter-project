export const controlState = {
    ShareModelOpen: false,

    shareModelInfo: {
        link:null,
    },

    customDatePortalInputOpen:false,
    pathQueue: [window.location.href], // Start with current URL
  currentIndex: 0,
  viewMode:false,
  calenderBookingType:'booking',
  isOpenSidebar:true,
  newReadedMsgs:[],
  systemModelOpen:false,
  SystemModelType:'',
  windowPathname:"",
  SystemModelInfo:{},
  sortingBy:{
    column:'',
    order:''
  }
}