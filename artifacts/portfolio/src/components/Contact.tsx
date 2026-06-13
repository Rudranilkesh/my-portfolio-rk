import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const socialLinks = [
    { id: "01", label: "GitHub", url: "https://github.com/Rudranilkesh" },
    { id: "02", label: "LinkedIn", url: "https://www.linkedin.com/in/rudranil-kesh-3aa8b3360/" },
    { id: "03", label: "LeetCode", url: "https://leetcode.com/u/rudranilkesh/" },
    { id: "04", label: "Email", url: "mailto:rudranilkesh6@gmail.com", display: "rudranilkesh6@gmail.com" },
    { id: "05", label: "X", url: "https://x.com/kesh_rudranil" }
  ];

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <h2 className="section-heading font-mono text-2xl md:text-3xl font-bold text-foreground" data-text="[05 // EXTERNAL CONSOLE]">
            [05 // EXTERNAL CONSOLE]
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="cyber-panel p-8"
          >
            <h3 className="font-mono text-secondary mb-6 text-lg border-b border-secondary/30 pb-2">
              &gt; ESTABLISH_CONNECTION
            </h3>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="font-mono text-xs text-muted-foreground uppercase block">
                  Operator_Name:
                </label>
                <input 
                  type="text" 
                  className="w-full bg-background border-2 border-border/50 p-3 font-mono text-sm focus:border-primary focus:outline-none transition-colors"
                  placeholder="ENTER NAME..."
                />
              </div>
              
              <div className="space-y-2">
                <label className="font-mono text-xs text-muted-foreground uppercase block">
                  Comms_Protocol (Email):
                </label>
                <input 
                  type="email" 
                  className="w-full bg-background border-2 border-border/50 p-3 font-mono text-sm focus:border-primary focus:outline-none transition-colors"
                  placeholder="ENTER EMAIL..."
                />
              </div>
              
              <div className="space-y-2">
                <label className="font-mono text-xs text-muted-foreground uppercase block">
                  Payload (Message):
                </label>
                <textarea 
                  rows={4}
                  className="w-full bg-background border-2 border-border/50 p-3 font-mono text-sm focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="ENTER MESSAGE..."
                ></textarea>
              </div>
              
              <button type="submit" className="cyber-button w-full py-4 text-sm font-bold bg-primary text-primary-foreground border-primary mt-4">
                [TRANSMIT_DATA]
              </button>
            </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col h-full"
          >
            <div className="cyber-panel p-8 flex-grow">
              <h3 className="font-mono text-secondary mb-6 text-lg border-b border-secondary/30 pb-2">
                &gt; SYSTEM_NODES
              </h3>
              
              <ul className="space-y-4 font-mono">
                {socialLinks.map((link) => (
                  <li key={link.id} className="group">
                    <a 
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-3 border border-transparent hover:border-primary/50 hover:bg-primary/5 transition-all"
                    >
                      <span className="text-muted-foreground group-hover:text-primary transition-colors">[{link.id}]</span>
                      <span className="text-foreground group-hover:text-white font-bold">{link.label}</span>
                      <span className="mx-2 text-border/30 hidden sm:inline-block">.........................</span>
                      <span className="text-xs text-secondary sm:ml-auto break-all truncate">
                        {link.display || link.url}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-8 text-center font-mono text-xs text-muted-foreground">
              <p>SYSTEM_UPTIME: ∞ // END_OF_TRANSMISSION</p>
              <p className="mt-2 text-border/40">© {new Date().getFullYear()} RUDRANIL KESH. ALL_RIGHTS_RESERVED.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
