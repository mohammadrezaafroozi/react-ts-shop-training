import type { ComponentProps } from "react";
type TVariant= "warning" | "danger"| "success"
type TButton =  ComponentProps<"button"> & {
    variant?: TVariant
}

function Button({ children,variant,style ,...rest }: TButton) {
  return (<button {...rest} style={{borderRadius:"6px", padding:"6px 12px",...style,...checkVariant(variant)}}>
    {children}
    </button>);
}

export default Button;

function checkVariant(variant?:TVariant){
    if(variant==="success"){
        return{ backgroundColor: "green", color:"white"}
    } else if(variant==="danger"){
        return{ backgroundColor:"red", color:"white"}
    }else if(variant==="warning"){
        return{ backgroundColor:"yellow", color:"black"}
    }


}