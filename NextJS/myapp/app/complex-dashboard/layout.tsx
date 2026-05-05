import React from "react";
import './dashboard.css';

export default function complexDashboardLayout({children,
section1,
section2,
section3

}:{
    children:React.ReactNode,
    section1:React.ReactNode,
    section2:React.ReactNode,
    section3:React.ReactNode
})
{
return(
    <>
    <div className="dashboard-container">
      <div className="main-content">{children}</div>
      <div className="slot-1">{section1}</div>
      <div className="slot-2">{section2}</div>
      <div className="slot-3">{section3}</div>
      </div>
    
    </>
)
}