export function ProjectArt({ kind }: { kind: string }) {
  if (kind === "support")
    return (
      <div className="project-art support-art" aria-hidden="true">
        <div className="support-preview">
          <div className="support-preview-heading">
            <span>relay.</span>
            <small>SUPPORT DESK</small>
          </div>
          <div className="support-order">
            <span>ORDER #042</span>
            <span>SHIPPED</span>
          </div>
          <div className="support-message">Your order. Your conversation.</div>
          <div className="support-message-line" />
          <div className="support-message-line short" />
        </div>
        <span className="art-caption">
          CUSTOMER SUPPORT / CONNECTED WORKFLOWS
        </span>
      </div>
    );
  if (kind === "pitch")
    return (
      <div className="project-art pitch-art" aria-hidden="true">
        <div className="pitch">
          <div className="pitch-line" />
          <div className="pitch-circle" />
          <div className="goal goal-left" />
          <div className="goal goal-right" />
          <i className="player p1" />
          <i className="player p2" />
          <i className="player p3" />
          <i className="player p4" />
          <i className="player p5" />
          <i className="player p6" />
        </div>
        <span className="art-caption">PITCHMATE / TEAM CONNECTIONS</span>
      </div>
    );
  if (kind === "containers")
    return (
      <div className="project-art container-art" aria-hidden="true">
        <div className="container-schema">
          <span>COMPOSE</span>
          <div className="container-nodes">
            <b>01</b>
            <b>02</b>
            <b>03</b>
          </div>
          <span className="linux-host">LINUX HOST</span>
        </div>
        <span className="art-caption">ISOLATED SERVICES. CONNECTED.</span>
      </div>
    );
  return (
    <div className="project-art terminal-art" aria-hidden="true">
      <div className="terminal-top">
        <span />
        <span />
        <span />
        <small>
          {kind === "terminal" ? "irc_server.cpp" : "minishell — bash"}
        </small>
      </div>
      <div className="terminal-content">
        {kind === "terminal" ? (
          <>
            <p>
              <span>server</span> :: listening
            </p>
            <p>↳ client connected</p>
            <p>↳ channel joined</p>
            <p>
              <span>message</span> → delivered
              <span className="terminal-cursor">_</span>
            </p>
          </>
        ) : (
          <>
            <p>
              <span>~</span> ./minishell
            </p>
            <p>$ echo &quot;hello, world&quot;</p>
            <p>hello, world</p>
            <p>
              $ <span className="terminal-cursor">_</span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
