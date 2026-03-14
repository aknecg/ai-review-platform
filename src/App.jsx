import React, { useState } from 'react';
import {
  FileText,
  Search,
  AlertTriangle,
  CheckCircle,
  Image as ImageIcon,
  AlertCircle,
  ClipboardCheck,
  LayoutDashboard,
  Zap,
  UserCheck,
  ArrowRightLeft
} from 'lucide-react';

const App = () => {
  const [step, setStep] = useState('input');
  const [isProcessing, setIsProcessing] = useState(false);

  const analysisResults = {
    numericalCheck: [
      { field: '家賃', data: '125,000円', draft: '120,000円', status: 'error', detail: '5,000円の乖離があります' },
      { field: '面積', data: '25.5㎡', draft: '25.5㎡', status: 'success', detail: '一致しています' },
      { field: '徒歩', data: '徒歩5分', draft: '徒歩8分', status: 'warning', detail: 'データシートより遅い表記になっています' },
    ],
    textRisks: [
      { category: '法的リスク', level: 'High', content: '「最高級の暮らし」という表現は誇大広告に該当する恐れがあります。', suggestion: '「上質な暮らし」への変更を検討してください。' },
      { category: '媒体ルール', level: 'Medium', content: 'SUUMO規定：駅名からの徒歩分数が未入力です。', suggestion: '最寄り駅からの分数を追記してください。' }
    ],
    missingItems: [
      { provider: 'LIFULL', item: '取引態様', status: 'missing' },
      { provider: '公正取引規約', item: '物件所在地（番地まで）', status: 'missing' }
    ],
    imageAnalysis: {
      status: 'caution',
      message: '間取り図とテキスト内の「1LDK」の不整合は検出されませんでしたが、キッチン写真の設備が最新のルールと一部異なります。'
    }
  };

  const handleStartAnalysis = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep('result');
    }, 2000);
  };

  const ProgressStep = ({ currentStep }) => (
    <div className="flex items-center justify-center mb-8 space-x-4">
      <div className={`flex items-center space-x-2 ${currentStep === 'input' ? 'text-blue-600 font-bold' : 'text-gray-400'}`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${currentStep === 'input' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}`}>1</div>
        <span>入力</span>
      </div>
      <div className="w-12 h-px bg-gray-300" />
      <div className={`flex items-center space-x-2 ${currentStep === 'result' ? 'text-blue-600 font-bold' : 'text-gray-400'}`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${currentStep === 'result' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}`}>2</div>
        <span>AI解析 & ダッシュボード</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      <header className="max-w-6xl mx-auto mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Zap className="text-blue-500 fill-blue-500" />
            AI拡張型・戦略的校閲プラットフォーム
          </h1>
          <p className="text-slate-500">単一調整担当者のための意思決定支援ダッシュボード</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
            <UserCheck size={20} />
          </div>
          <div>
            <p className="text-xs text-slate-400 leading-none">担当者</p>
            <p className="text-sm font-semibold">田中 太郎</p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        <ProgressStep currentStep={step} />

        {step === 'input' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { id: 'dataSheet', title: '元物件データシート', icon: <FileText className="text-blue-500" /> },
              { id: 'adDraft', title: '広告原稿 (単一媒体)', icon: <ClipboardCheck className="text-green-500" /> },
              { id: 'ruleBook', title: '法的/媒体ルール (過去事例)', icon: <Search className="text-purple-500" /> },
            ].map((card) => (
              <div key={card.id} className="bg-white border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer group">
                <div className="mb-4 transform group-hover:scale-110 transition-transform">
                  {React.cloneElement(card.icon, { size: 48 })}
                </div>
                <h3 className="font-bold mb-2">{card.title}</h3>
                <p className="text-xs text-slate-400 text-center">ファイルをドラッグ＆ドロップ<br/>またはクリックして選択</p>
              </div>
            ))}

            <div className="md:col-span-3 mt-8 flex justify-center">
              <button
                onClick={handleStartAnalysis}
                disabled={isProcessing}
                className={`px-12 py-4 rounded-full font-bold text-lg shadow-lg flex items-center gap-3 transition-all ${isProcessing ? 'bg-slate-400 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    統合AI BPRエンジン解析中...
                  </>
                ) : (
                  <>
                    <Zap size={24} />
                    AI解析を開始する
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {step === 'result' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

            {/* 左サイド: AI解析インサイト */}
            <div className="lg:col-span-8 space-y-6">
              <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <LayoutDashboard size={20} className="text-blue-400" />
                    <h2 className="font-bold">AI調整担当者ダッシュボード</h2>
                  </div>
                  <span className="text-xs bg-red-500 px-2 py-1 rounded-full animate-pulse">3つの重大な不整合を検出</span>
                </div>

                <div className="p-6 space-y-8">
                  {/* 数値クロスチェック */}
                  <div>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                      <ArrowRightLeft size={16} /> 数値データ・クロスチェック
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="text-xs text-slate-400 border-b border-slate-100">
                            <th className="pb-2 font-medium">項目</th>
                            <th className="pb-2 font-medium">元データ</th>
                            <th className="pb-2 font-medium">広告原稿</th>
                            <th className="pb-2 font-medium">判定</th>
                          </tr>
                        </thead>
                        <tbody className="text-sm">
                          {analysisResults.numericalCheck.map((item, idx) => (
                            <tr key={idx} className="border-b border-slate-50 last:border-0">
                              <td className="py-3 font-medium">{item.field}</td>
                              <td className="py-3 text-slate-500">{item.data}</td>
                              <td className="py-3 font-semibold">{item.draft}</td>
                              <td className="py-3">
                                <div className="flex items-center gap-2">
                                  {item.status === 'error' && <AlertCircle className="text-red-500" size={16} />}
                                  {item.status === 'warning' && <AlertTriangle className="text-amber-500" size={16} />}
                                  {item.status === 'success' && <CheckCircle className="text-green-500" size={16} />}
                                  <span className={`text-xs ${item.status === 'error' ? 'text-red-600' : item.status === 'warning' ? 'text-amber-600' : 'text-green-600'}`}>
                                    {item.detail}
                                  </span>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* NLPテキスト解析 & 媒体ルール */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <h3 className="text-xs font-bold text-slate-500 mb-3 flex items-center gap-2">
                        <AlertTriangle size={14} /> AI NLP テキストリスク分析
                      </h3>
                      <div className="space-y-3">
                        {analysisResults.textRisks.map((risk, idx) => (
                          <div key={idx} className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-l-red-400">
                            <div className="flex justify-between mb-1">
                              <span className="text-[10px] font-bold px-2 py-0.5 bg-red-100 text-red-700 rounded-full">{risk.category}</span>
                              <span className="text-[10px] text-slate-400">重要度: {risk.level}</span>
                            </div>
                            <p className="text-xs font-bold text-slate-800 mb-1">{risk.content}</p>
                            <p className="text-[10px] text-blue-600 bg-blue-50 p-1 rounded">AI提案: {risk.suggestion}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <h3 className="text-xs font-bold text-slate-500 mb-3 flex items-center gap-2">
                        <Search size={14} /> AI 必須項目チェック (SUUMO/LIFULL)
                      </h3>
                      <div className="space-y-2">
                        {analysisResults.missingItems.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between bg-white px-3 py-2 rounded-lg shadow-sm">
                            <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                              <span className="text-xs font-medium text-slate-600">{item.provider}</span>
                            </div>
                            <span className="text-xs font-bold text-red-500">不足: {item.item}</span>
                          </div>
                        ))}
                        <div className="flex items-center justify-between bg-white px-3 py-2 rounded-lg shadow-sm border border-green-100">
                          <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                            <span className="text-xs font-medium text-slate-600">公正取引規約</span>
                          </div>
                          <span className="text-xs font-bold text-green-600">全て適合</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 画像/注記整合性 */}
                  <div className="bg-blue-50/50 rounded-xl p-4 flex items-start gap-4 border border-blue-100">
                    <div className="bg-white p-2 rounded-lg shadow-sm border border-blue-200">
                      <ImageIcon className="text-blue-500" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-blue-700 mb-1 tracking-wider uppercase">AI 画像/注記 整合性アナライザー</h3>
                      <p className="text-xs text-blue-900 leading-relaxed">{analysisResults.imageAnalysis.message}</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* 右サイド: 戦略的判断・決定パネル */}
            <div className="lg:col-span-4 space-y-6">
              <section className="bg-white rounded-2xl shadow-sm border-2 border-green-500 p-6">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <UserCheck size={18} />
                  </div>
                  <div>
                    <h2 className="font-bold text-slate-900 leading-none text-sm">人間による戦略的判断</h2>
                    <p className="text-[10px] text-slate-400">グレーゾーンの解決 ＆ 最終決定</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">判断・指示コメント</label>
                    <textarea
                      className="w-full h-32 p-3 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all outline-none"
                      placeholder="AIが検出した不整合への修正指示を入力してください..."
                      defaultValue="家賃の表記ミスを確認しました。また、NLPで指摘された『最高級』の表現を『都心を見渡す上質な住空間』へ修正してください。駅徒歩数はデータシートが正しいです。"
                    />
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      焦点領域のタスク
                    </div>
                    <ul className="text-xs space-y-2 text-slate-500">
                      <li className="flex items-center gap-2">
                        <input type="checkbox" checked readOnly className="rounded text-blue-500" />
                        グレーゾーン表現の最終確認
                      </li>
                      <li className="flex items-center gap-2">
                        <input type="checkbox" checked readOnly className="rounded text-blue-500" />
                        数値修正指示の承認
                      </li>
                      <li className="flex items-center gap-2">
                        <input type="checkbox" className="rounded text-blue-500" />
                        広告品質の一貫性チェック
                      </li>
                    </ul>
                  </div>

                  <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2">
                    <CheckCircle size={20} />
                    最終承認 & 修正指示を送信
                  </button>

                  <button className="w-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold py-2 rounded-xl text-sm transition-all">
                    元データシートへのフィードバック
                  </button>
                </div>
              </section>

              {/* 出力結果のプレビュー */}
              <section className="bg-slate-900 rounded-2xl p-6 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4">
                  <div className="bg-green-500/20 text-green-400 text-[10px] font-bold px-2 py-1 rounded border border-green-500/30">
                    一貫した高品質
                  </div>
                </div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">構造化された修正指示 (JSON)</h3>
                <div className="bg-slate-800 p-4 rounded-lg font-mono text-[10px] text-blue-300 overflow-x-auto">
                  <pre>{`{
  "correction_id": "ERR-2024-001",
  "priority": "HIGH",
  "targets": [
    { "field": "rent", "value": 125000 },
    { "field": "catchphrase", "update": "refined" }
  ],
  "status": "pending_human_final"
}`}</pre>
                </div>
                <div className="mt-4 flex items-center text-xs text-slate-400 gap-1">
                  <CheckCircle size={12} className="text-green-500" />
                  自動DIFFチェック完了
                </div>
              </section>
            </div>

          </div>
        )}
      </main>

      <footer className="max-w-6xl mx-auto mt-12 pt-8 border-t border-slate-200 text-center text-slate-400 text-xs">
        <p>© 2024 AI-Enhanced Strategic Quality Review Workflow Simulator</p>
      </footer>
    </div>
  );
};

export default App;
