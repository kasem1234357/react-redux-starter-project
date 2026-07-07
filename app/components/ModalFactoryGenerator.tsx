type Props = {
    data: any;
    modalType: string;
    closeFunction: any;
}

function ModalFactoryGenerator({modalType,data,closeFunction}: Props) {
    const {section ,id,...info} = data
 switch (modalType) {
    
    default:
      return <div>Wrong case</div>
  }
}

export default ModalFactoryGenerator