import  { ThemeProvider, useCallTool, useOpenExternal, useToolContext } from "mcp-use/react"

const classes = {
  card: "rounded-2xl border border-zinc-200 bg-white...",
  muted: "text-sm text-zinc-600 dark:text-zinc-400",
  error: "text-sm text-red-600 dark:text-red-400",
  pulse: "animate-pulse rounded bg-zinc-200 dark:bg-...",
  title: "text-lg font-semibold",
  grid: "grid grid-cols-2 gap-3 text-sm",
  box: "rounded-lg bg-zinc-50 p-3 dark:bg-zinc-900",
  label: "text-zinc-500 dark:text-zinc-400",
  value: "text-base font-semibold",
  link: "text-sm font-medium text-blue-600 hover:underline",
  btn: "inline-flex items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300",
} as const;


export  default function RepositoryOverview() {
  const view = useToolContext<"get-repository-overview">();
  const issuesTool= useCallTool("get-recent-issues");
  const openExternal = useOpenExternal();

  const {status, toolOutput:data, error, toolInput} = view;
  const {owner,repo} = toolInput ?? {}
  const  issues  = issuesTool.data?.structuredContent.issues ??[]
  
     return (
      <ThemeProvider>
        <div className={classes.card}>
                  
        {
            status === "error" && (
            <p className={classes.error}>{error.message}</p>
           )
        }

        {
            status === "ready" && data && (
                <div className="space-y-4">
                    <div>
                      <h2 className={classes.title}>{data.name}</h2>
                      <p  className={classes.muted}>{ data.description}</p>
                    </div>
                        <div className={classes.grid}>
                            {(
                                [
                                   ["Stars", data.stargazers_count.toLocaleString()] ,
                                   ["Forks", data.forks_count.toLocaleString()],
                                   ["Language", data.language],
                                   ["Open Items", data.open_issues_count.toLocaleString()]
                                ] as  const
                            ).map(([label,value])=>(
                                <div key={label} className={classes.box}>
                                    <div className={classes.label}>{label}</div>
                                    <div className={classes.value}>{value}</div>
                                </div>
                            ))}

                            <button type="button" className={classes.link}
                              onClick={()=> openExternal({url:data.html_url})}
                            >

                                View on   Github
                            </button>

                            <button
                              type="button"
                              className={classes.btn}
                              onClick={()=>{
                                if( owner  &&  repo ){
                                    issuesTool.callTool({owner,repo}).catch(()=>{})
                                }
                              }}
                            >
                                {issuesTool.isPending ?  "Loading...." : "Load Issues" }
                               </button>


                         <ul className="space-y-2">
                             {
                                issues.map(item=> (
                                    <li key={item.number}>
                                    <button
                                    
                                      type="button"
                                      className={classes.link}
                                      onClick={()=> openExternal({url:item.html_url})}
                                    >
                                        #{item.number} {item.title}
                                    </button>
                                    </li>
                                ))
                            }
                         </ul>




                        </div>  
                </div>    
            )       
        }
        </div>      
       </ThemeProvider>
    )  

}