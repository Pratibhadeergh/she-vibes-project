fetch("https://api.github.com/users/PratibhaDeergh")
  .then(response => response.json())
  .then(data => {
    console.log("Username:", data.login);
    console.log("Public repos:", data.public_repos);
    console.log("Followers:", data.followers);
    console.log("Bio:", data.bio);
  })
  .catch(error => {
    console.log("Error:", error);
  });
  

