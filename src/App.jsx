import React from 'react'
import Card from './components/Card'
const App = () => {

  const jobOpenings = [
    {
      brandLogo: "https://img.freepik.com/premium-vector/google-logo_1273375-1572.jpg?semt=ais_hybrid&w=740&q=80",
      companyName: "Google",
      dateHosted: "3 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      payPerHour: 45,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
      companyName: "Apple",
      dateHosted: "7 days ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: 60,
      location: "Bengaluru, India"
    },
    {
      brandLogo: "https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg?semt=ais_hybrid&w=740&q=80",
      companyName: "Meta",
      dateHosted: "1 day ago",
      post: "Frontend Engineer",
      tag1: "Part Time",
      tag2: "Junior Level",
      payPerHour: 40,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
      companyName: "Amazon",
      dateHosted: "5 days ago",
      post: "Cloud Support Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      payPerHour: 38,
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
      companyName: "Netflix",
      dateHosted: "10 days ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: 70,
      location: "Remote, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/1024px-Microsoft_logo.svg.png",
      companyName: "Microsoft",
      dateHosted: "2 days ago",
      post: "Data Analyst",
      tag1: "Full Time",
      tag2: "Junior Level",
      payPerHour: 42,
      location: "Pune, India"
    },
    {
      brandLogo: "https://www.logo.wine/a/logo/Uber/Uber-Logo.wine.svg",
      companyName: "Uber",
      dateHosted: "6 days ago",
      post: "Mobile App Developer",
      tag1: "Part Time",
      tag2: "Senior Level",
      payPerHour: 55,
      location: "Bengaluru, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8fYsTmR0-TXLa06mx13LRXBgbNyBgylU3cw&s",
      companyName: "Airbnb",
      dateHosted: "4 days ago",
      post: "UI/UX Designer",
      tag1: "Full Time",
      tag2: "Junior Level",
      payPerHour: 35,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Tesla_Motors.svg/1587px-Tesla_Motors.svg.png",
      companyName: "Tesla",
      dateHosted: "8 days ago",
      post: "Automation Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: 65,
      location: "Pune, India"
    },
    {
      brandLogo: "https://www.nvidia.com/content/nvidiaGDC/us/en_US/about-nvidia/legal-info/logo-brand-usage/_jcr_content/root/responsivegrid/nv_container_392921705/nv_container/nv_image.coreimg.100.1070.png/1703060329053/nvidia-logo-vert.png",
      companyName: "NVIDIA",
      dateHosted: "9 days ago",
      post: "AI Research Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: 75,
      location: "Bengaluru, India"
    }
  ];
  
  return (
    <div className="parent">
     {jobOpenings.map(function(elem, index){
      return (
        // <Card key={index} brandLogo={elem.brandLogo} companyName={elem.companyName} dateHosted={elem.dateHosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} payPerHour={elem.payPerHour} location={elem.location} />
        <div key={index}>
          <Card brandLogo={elem.brandLogo} companyName={elem.companyName} dateHosted={elem.dateHosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} payPerHour={elem.payPerHour} location={elem.location} />
        </div>
      )
     })}
    </div>
  )
}

export default App