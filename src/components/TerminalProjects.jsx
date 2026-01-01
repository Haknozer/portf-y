import React, { useState, useRef, useEffect } from 'react'
import { SiGithub } from 'react-icons/si'
import { useLanguage } from '../context/LanguageContext'

function TerminalProjects({ repos, loading, apiError, githubUsername }) {
    const { t } = useLanguage()
    const [currentPath, setCurrentPath] = useState('~')
    const [commandHistory, setCommandHistory] = useState([])
    const [inputValue, setInputValue] = useState('')
    const [historyIndex, setHistoryIndex] = useState(-1)
    const [commandLog, setCommandLog] = useState([])
    const inputRef = useRef(null)
    const terminalRef = useRef(null)

    // Helper: translate generic key or return text
    const tt = (key, params = {}) => {
        let text = t(`projects.terminal.${key}`)
        if (text === `projects.terminal.${key}`) return key // Fallback
        Object.keys(params).forEach(param => {
            text = text.replace(`{${param}}`, params[param])
        })
        return text
    }

    // Dillere göre projeleri grupla
    const projectsByLanguage = repos.reduce((acc, repo) => {
        const lang = repo.language || 'other'
        if (!acc[lang]) acc[lang] = []
        acc[lang].push(repo)
        return acc
    }, {})

    // Terminal'e tıklanınca input'a fokusla
    const focusInput = () => {
        inputRef.current?.focus()
    }

    // Scroll to bottom
    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight
        }
    }, [commandLog])

    // İlk açılışta otomatik ls komutu
    useEffect(() => {
        if (!loading && repos.length > 0 && commandLog.length === 0) {
            executeCommand('ls')
        }
    }, [loading, repos])

    // Komutu işle
    const executeCommand = (cmd) => {
        const trimmedCmd = cmd.trim().toLowerCase()
        const parts = trimmedCmd.split(' ')
        const command = parts[0]
        const arg = parts.slice(1).join(' ')

        let output = []

        switch (command) {
            case 'ls':
                if (currentPath === '~') {
                    // Ana dizin - dilleri göster
                    output = [
                        { type: 'info_key', prefix: '📁 ', key: 'categories', suffix: ':' },
                        {
                            type: 'folders', items: Object.keys(projectsByLanguage).map(lang => ({
                                name: lang.toLowerCase(),
                                count: projectsByLanguage[lang].length
                            }))
                        }
                    ]
                } else {
                    // Alt dizin - projeleri göster
                    const lang = currentPath.replace('~/', '')
                    const langKey = Object.keys(projectsByLanguage).find(
                        k => k.toLowerCase() === lang.toLowerCase()
                    )
                    if (langKey && projectsByLanguage[langKey]) {
                        output = [
                            { type: 'info_key', prefix: '📂 ' + langKey + ' ', key: 'projects_in', suffix: ':' },
                            { type: 'projects', items: projectsByLanguage[langKey] }
                        ]
                    }
                }
                break

            case 'cd':
                if (!arg || arg === '~') {
                    setCurrentPath('~')
                    output = [{ type: 'success_key', prefix: '📍 ', key: 'dir_home' }]
                } else if (arg === '..') {
                    setCurrentPath('~')
                    output = [{ type: 'success_key', prefix: '📍 ', key: 'dir_up' }]
                } else {
                    const langKey = Object.keys(projectsByLanguage).find(
                        k => k.toLowerCase() === arg.toLowerCase()
                    )
                    if (langKey) {
                        setCurrentPath(`~/${arg.toLowerCase()}`)
                        output = [
                            { type: 'success_key', prefix: `📂 ${langKey} `, key: 'dir_entered', params: { dir: langKey } },
                            { type: 'info_key', prefix: '💡 ', key: 'hint_ls' }
                        ]
                    } else {
                        output = [{ type: 'error_key', prefix: '❌ ', key: 'dir_not_found', suffix: `: ${arg}` }]
                    }
                }
                break

            case 'cat':
                if (!arg) {
                    output = [{ type: 'error_key', key: 'usage', suffix: ': cat <project-name>' }]
                } else {
                    // Tüm projelerde ara
                    let foundRepo = null
                    Object.values(projectsByLanguage).forEach(repos => {
                        const repo = repos.find(r => r.name.toLowerCase() === arg.toLowerCase())
                        if (repo) foundRepo = repo
                    })

                    if (foundRepo) {
                        output = [
                            { type: 'info_key', prefix: `📄 ${foundRepo.name} `, key: 'file_content', suffix: ':' },
                            { type: 'file-content', project: foundRepo }
                        ]
                    } else {
                        output = [{ type: 'error_key', prefix: '❌ ', key: 'dir_not_found', suffix: `: ${arg}` }]
                    }
                }
                break

            case 'open':
                if (!arg) {
                    output = [{ type: 'error_key', key: 'usage', suffix: ': open <project-name>' }]
                } else {
                    let foundRepo = null
                    Object.values(projectsByLanguage).forEach(repos => {
                        const repo = repos.find(r => r.name.toLowerCase() === arg.toLowerCase())
                        if (repo) foundRepo = repo
                    })

                    if (foundRepo) {
                        window.open(foundRepo.html_url, '_blank')
                        output = [{ type: 'success_key', prefix: `🚀 ${foundRepo.name} `, key: 'opening' }]
                    } else {
                        output = [{ type: 'error_key', prefix: '❌ ', key: 'dir_not_found', suffix: `: ${arg}` }]
                    }
                }
                break

            case 'clear':
                setCommandLog([])
                return

            case 'help':
                output = [
                    {
                        type: 'help', items: [
                            { cmd: 'ls', descKey: 'ls_desc' },
                            { cmd: 'cd <dir>', descKey: 'cd_desc' },
                            { cmd: 'cat <project>', descKey: 'cat_desc' },
                            { cmd: 'open <project>', descKey: 'open_desc' },
                            { cmd: 'clear', descKey: 'clear_desc' },
                            { cmd: 'help', descKey: 'help_desc' },
                        ]
                    }
                ]
                break

            default:
                if (command) {
                    output = [{ type: 'error_key', prefix: `bash: ${command}: `, key: 'command_not_found' }]
                }
        }

        const newLog = {
            command: cmd,
            path: currentPath,
            output: output
        }

        setCommandLog(prev => [...prev, newLog])
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            if (inputValue.trim()) {
                setCommandHistory(prev => [...prev, inputValue])
                setHistoryIndex(-1)
                executeCommand(inputValue)
                setInputValue('')
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            if (historyIndex < commandHistory.length - 1) {
                const newIndex = historyIndex + 1
                setHistoryIndex(newIndex)
                setInputValue(commandHistory[commandHistory.length - 1 - newIndex])
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault()
            if (historyIndex > 0) {
                const newIndex = historyIndex - 1
                setHistoryIndex(newIndex)
                setInputValue(commandHistory[commandHistory.length - 1 - newIndex])
            } else if (historyIndex === 0) {
                setHistoryIndex(-1)
                setInputValue('')
            }
        }
    }

    // Projeleri render et (File content görünümü)
    const renderFileContent = (project) => (
        <div className="bg-slate-800/50 p-4 rounded-lg my-2 font-mono text-sm border border-slate-700">
            <div className="text-sky-400">const project = {'{'}</div>
            <div className="pl-4">
                <span className="text-purple-400">name:</span> <span className="text-green-400">"{project.name}"</span>,
            </div>
            {project.description && (
                <div className="pl-4">
                    <span className="text-purple-400">description:</span> <span className="text-green-400">"{project.description}"</span>,
                </div>
            )}
            <div className="pl-4">
                <span className="text-purple-400">language:</span> <span className="text-green-400">"{project.language}"</span>,
            </div>
            <div className="pl-4">
                <span className="text-purple-400">stars:</span> <span className="text-orange-400">{project.stargazers_count}</span>,
            </div>
            <div className="pl-4">
                <span className="text-purple-400">url:</span> <span className="text-green-400">"{project.html_url}"</span>
            </div>
            <div className="text-sky-400">{'}'}</div>
            <div className="mt-2 text-slate-500">// {tt('hint_ls')}</div>
        </div>
    )

    return (
        <div className="w-full max-w-4xl mx-auto rounded-lg overflow-hidden border border-slate-700/50 shadow-2xl bg-[#0d1117] font-mono text-sm" onClick={focusInput}>
            {/* Terminal Header */}
            <div className="bg-[#161b22] px-4 py-2 flex items-center justify-between border-b border-slate-700/50">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="text-slate-400 text-xs">hakan@portfolio:~</div>
            </div>

            {/* Terminal Body */}
            <div ref={terminalRef} className="p-4 h-[500px] overflow-y-auto cursor-text">
                {/* Welcome Message */}
                <div className="mb-4 text-slate-400">
                    {tt('welcome')}
                </div>

                {loading ? (
                    <div className="text-yellow-400">GitHub {tt('projects_loaded')}..</div>
                ) : apiError ? (
                    <div className="text-red-400">{apiError}</div>
                ) : (
                    <>
                        {/* History */}
                        {commandLog.map((log, i) => (
                            <div key={i} className="mb-4">
                                <div className="flex items-center gap-2 text-slate-400">
                                    <span className="text-green-400">hakan@portfolio</span>
                                    <span className="text-purple-400">{log.path}</span>
                                    <span className="text-slate-500">$</span>
                                    <span className="text-slate-200">{log.command}</span>
                                </div>
                                <div className="mt-1 pl-4">
                                    {log.output.map((out, j) => (
                                        <div key={j} className="mb-1">
                                            {/* Legacy Text Support (fallback) */}
                                            {out.type === 'error' && <span className="text-red-400">{out.text}</span>}
                                            {out.type === 'success' && <span className="text-green-400">{out.text}</span>}
                                            {out.type === 'info' && <span className="text-sky-400">{out.text}</span>}

                                            {/* New Dynamic Key Support */}
                                            {out.type === 'error_key' && (
                                                <span className="text-red-400">
                                                    {out.prefix}{tt(out.key, out.params)}{out.suffix}
                                                </span>
                                            )}
                                            {out.type === 'success_key' && (
                                                <span className="text-green-400">
                                                    {out.prefix}{tt(out.key, out.params)}{out.suffix}
                                                </span>
                                            )}
                                            {out.type === 'info_key' && (
                                                <span className="text-sky-400">
                                                    {out.prefix}{tt(out.key, out.params)}{out.suffix}
                                                </span>
                                            )}

                                            {out.type === 'folders' && (
                                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                                                    {out.items.map((item, k) => (
                                                        <span key={k} className="text-blue-400 font-bold hover:underline cursor-pointer">
                                                            {item.name}/ <span className="text-slate-500 font-normal">({item.count})</span>
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            {out.type === 'projects' && (
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                                                    {out.items.map((repo, k) => (
                                                        <div key={k} className="flex items-center gap-2 group cursor-pointer hover:bg-slate-800/50 p-1 rounded">
                                                            <SiGithub className="text-slate-500" />
                                                            <span className="text-green-400">{repo.name}</span>
                                                            <span className="text-slate-600 text-xs">{repo.description?.slice(0, 30)}...</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {out.type === 'file-content' && renderFileContent(out.project)}

                                            {out.type === 'help' && (
                                                <div className="mt-2 space-y-1">
                                                    {out.items.map((item, k) => (
                                                        <div key={k} className="grid grid-cols-[120px_1fr] gap-4">
                                                            <span className="text-yellow-400">{item.cmd}</span>
                                                            <span className="text-slate-400">
                                                                {item.descKey ? tt(item.descKey) : item.desc}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}

                        {/* Input Line */}
                        <div className="flex items-center gap-2 text-slate-400">
                            <span className="text-green-400">hakan@portfolio</span>
                            <span className="text-purple-400">{currentPath}</span>
                            <span className="text-slate-500">$</span>
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="flex-1 bg-transparent border-none outline-none text-slate-200"
                            />
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default TerminalProjects
