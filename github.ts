import { number } from "zod";

export type  GithubRepoInfo = {
   name: string;
   description: string | null;
   stargazers_count: number;
   language: string | null;
   forks_count: number;
   open_issues_count: number;
   html_url: string;
}


export  type  GithubIssue = {
    number:number;
    title:string;
    html_url:string;
}

//normal  function to fetch the repository information from GitHub API

export async function getGithubRepo(
             owner: string, repo: string):
             Promise<GithubRepoInfo> {

   const trimmedOwner = owner.trim();
   const trimmedRepo = repo.trim();

   if (!trimmedOwner || !trimmedRepo) {
      throw new Error('Owner and repository name must be provided.');
   }  

   const apiUrl = `https://api.github.com/repos/${encodeURIComponent(trimmedOwner)}/${encodeURIComponent(trimmedRepo)}`;

   const response = await fetch(apiUrl, {
    //  method: 'GET',
      headers: {
         'Accept': 'application/vnd.github.v3+json',
         'User-Agent': 'github-insights-app'
      }
   });

    if(response.status === 404) {
        throw new Error(`Repository not found: ${trimmedOwner}/${trimmedRepo}`);
    }

    if (!response.ok) {     
    throw new Error(`Failed to fetch repository info: ${response.status}`);
  }     

    const data = await response.json() as GithubRepoInfo;


    return {        
       name: data.name,
        description: data.description,
        stargazers_count: data.stargazers_count,
        language: data.language,
        forks_count: data.forks_count,
        open_issues_count: data.open_issues_count,
        html_url: data.html_url 
    }    
}   

export async  function  getRecentIssues(
    owner:string,
    repo:string
): Promise<GithubIssue[]>{

const trimmedOwner = owner.trim();
   const trimmedRepo = repo.trim();

   if (!trimmedOwner || !trimmedRepo) {
      throw new Error('Owner and repository name must be provided.');
   }  

   const apiUrl = `https://api.github.com/repos/${encodeURIComponent(trimmedOwner)}/${encodeURIComponent(trimmedRepo)}/issues?state=open&per_page=30`;

   const response = await fetch(apiUrl, {
    //  method: 'GET',
      headers: {
         'Accept': 'application/vnd.github.v3+json',
         'User-Agent': 'github-insights-app'
      }
   });

    if(response.status === 404) {
        throw new Error(`Repository not found: ${trimmedOwner}/${trimmedRepo}`);
    }

    if (!response.ok) {     
    throw new Error(`Failed to fetch repository info: ${response.status}`);
    }
    
    const  items  = (await response.json()) as
            Array<GithubIssue  & {pull_request?:unknown}>

    return items.filter((item)=>item.pull_request === undefined ).slice(0,5).map(({number,title,html_url})=>({number,title,html_url}))

}