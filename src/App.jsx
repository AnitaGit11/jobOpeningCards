import React from 'react'
import Card from './components/Card'


const App = () => {

  const jobs = [
    {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/3840px-Google_%22G%22_logo.svg.png",
    brandName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$8500/month",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://www.freeiconspng.com/thumbs/apple-logo-icon/apple-icon-27.png",
    brandName: "Apple",
    datePosted: "5 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$9000/month",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/004/201/564/small/meta-social-network-emblem-blue-stylish-letter-m-or-mobius-band-vector.jpg",
    brandName: "Meta",
    datePosted: "3 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$12000/month",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlQC8zoGKyaMRDAgp9s-IEsGe1vKqWN1EC-Q&s",
    brandName: "Amazon",
    datePosted: "1 day ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$8000/month",
    location: "Pune, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1qA65lbq7b6F7V-uQXDfHnTtyCLC4M_Zj1Q&s",
    brandName: "Netflix",
    datePosted: "6 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$13000/month",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRorZ3N7ebM-UJ7ZrVpl4YoZH6p9BweEVfLzQ&s",
    brandName: "Microsoft",
    datePosted: "4 days ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$9500/month",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnKG9q1CSlce9wrSB-I1sd9Q66pJsaNlbJRg&s",
    brandName: "Adobe",
    datePosted: "7 days ago",
    post: "UI Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$6000/month",
    location: "Noida, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM6ZI48oqZNxusiEzG7CzV4hUmPOgUgXxsVw&s",
    brandName: "Tesla",
    datePosted: "2 days ago",
    post: "Software Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$11000/month",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaI0-AaIAcwVCkcnR8xdetso-wz9rCOVJB5Q&s",
    brandName: "Uber",
    datePosted: "8 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$9000/month",
    location: "Gurgaon, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREa-oxOO0UfhMH4vGWjFTj_HFg4zlpT_W1kg&s",
    brandName: "Airbnb",
    datePosted: "10 days ago",
    post: "React Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$7000/month",
    location: "Remote"
  }
  ]
  return (
   <div className="parent">
    {jobs.map(function(elem,index){
      return <div key={index}>
        <Card logo={elem.brandLogo} company={elem.brandName} datePost={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} />
        </div>
    })}
   </div>
  )
}

export default App