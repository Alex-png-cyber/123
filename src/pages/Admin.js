import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const AdminContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
`;

const PageTitle = styled.h1`
  text-align: center;
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 40px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
`;

const AdminTabs = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  border-bottom: 2px solid #ecf0f1;
  padding-bottom: 10px;
`;

const TabButton = styled.button`
  background: ${props => props.active ? '#667eea' : 'white'};
  color: ${props => props.active ? 'white' : '#7f8c8d'};
  border: 1px solid #e0e0e0;
  padding: 10px 20px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;

  &:hover {
    background: ${props => props.active ? '#5a6fd8' : '#f8f9fa'};
    transform: translateY(-2px);
  }
`;

const EditorSection = styled.div`
  background: white;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  color: #2c3e50;
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  min-height: 200px;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 20px;
`;

const SaveButton = styled.button`
  background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 25px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(39, 174, 96, 0.4);
  }
`;

const DeleteButton = styled.button`
  background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 25px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(231, 76, 60, 0.4);
  }
`;

const ContentList = styled.div`
  margin-top: 30px;
`;

const ContentItem = styled.div`
  background: #f8f9fa;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s ease;

  &:hover {
    background: #e9ecef;
    transform: translateX(5px);
  }
`;

const ContentInfo = styled.div`
  flex: 1;
  
  h4 {
    color: #2c3e50;
    margin-bottom: 5px;
  }
  
  p {
    color: #7f8c8d;
    font-size: 0.9rem;
    margin: 0;
  }
`;

const ContentActions = styled.div`
  display: flex;
  gap: 10px;
`;

const ActionButton = styled.button`
  background: none;
  border: 1px solid #e0e0e0;
  padding: 8px 15px;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;

  &:hover {
    border-color: #667eea;
    color: #667eea;
  }

  &.delete {
    &:hover {
      border-color: #e74c3c;
      color: #e74c3c;
    }
  }
`;

const StatusMessage = styled.div`
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  text-align: center;
  font-weight: 500;

  ${props => props.type === 'success' && `
    background: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
  `}

  ${props => props.type === 'error' && `
    background: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
  `}

  ${props => props.type === 'info' && `
    background: #d1ecf1;
    color: #0c5460;
    border: 1px solid #bee5eb;
  `}
`;

function Admin({ user }) {
  const [activeTab, setActiveTab] = useState('essays');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [editingItem, setEditingItem] = useState(null);

  // 编辑表单数据
  const [essayForm, setEssayForm] = useState({
    title: '',
    content: '',
    author: user ? user.nickname : ''
  });

  const [homeForm, setHomeForm] = useState({
    heroTitle: '欢迎来到我的博客',
    heroSubtitle: '在这里，我分享技术心得、生活感悟和个人成长的故事。希望每一个字句都能温暖你的心，每一个故事都能触动你的灵魂。',
    aboutContent: '你好！我是一个热爱生活、热爱编程的博主。在这个小小的博客里，我记录着生活中的美好瞬间，分享着技术学习的心得体会。',
    stats: { posts: 25, views: 1234, comments: 89, likes: 456 }
  });

  // 从localStorage加载数据
  useEffect(() => {
    loadEssays();
    loadHomeContent();
  }, []);

  const showStatus = (type, message) => {
    setStatus({ type, message });
    setTimeout(() => setStatus({ type: '', message: '' }), 3000);
  };

  const loadEssays = () => {
    const saved = localStorage.getItem('essays');
    if (saved) {
      const essays = JSON.parse(saved);
      if (essays.length > 0) {
        setEditingItem(essays[0]);
        setEssayForm({
          title: essays[0].title,
          content: essays[0].content,
          author: essays[0].author
        });
      }
    }
  };

  const loadHomeContent = () => {
    const saved = localStorage.getItem('homeContent');
    if (saved) {
      setHomeForm(JSON.parse(saved));
    }
  };

  const saveEssay = () => {
    if (!essayForm.title.trim() || !essayForm.content.trim()) {
      showStatus('error', '请填写标题和内容');
      return;
    }

    const essays = JSON.parse(localStorage.getItem('essays') || '[]');

    if (editingItem && editingItem.id) {
      // 更新现有随笔
      const updated = essays.map(e =>
        e.id === editingItem.id
          ? { ...e, title: essayForm.title, content: essayForm.content }
          : e
      );
      localStorage.setItem('essays', JSON.stringify(updated));
      showStatus('success', '随笔更新成功！');
    } else {
      // 创建新随笔
      const newEssay = {
        id: Date.now(),
        title: essayForm.title,
        content: essayForm.content,
        author: essayForm.author,
        date: new Date().toISOString().split('T')[0],
        likes: 0,
        comments: 0
      };
      essays.unshift(newEssay);
      localStorage.setItem('essays', JSON.stringify(essays));
      showStatus('success', '随笔创建成功！');
    }

    // 重置表单
    setEssayForm({ ...essayForm, title: '', content: '' });
    setEditingItem(null);
  };

  const saveHomeContent = () => {
    localStorage.setItem('homeContent', JSON.stringify(homeForm));
    showStatus('success', '首页内容更新成功！');
  };

  const loadEssayForEdit = (essayId) => {
    const essays = JSON.parse(localStorage.getItem('essays') || '[]');
    const essay = essays.find(e => e.id === essayId);
    if (essay) {
      setEditingItem(essay);
      setEssayForm({
        title: essay.title,
        content: essay.content,
        author: essay.author
      });
      setActiveTab('essays');
    }
  };

  const deleteEssay = (essayId) => {
    if (window.confirm('确定要删除这篇随笔吗？')) {
      const essays = JSON.parse(localStorage.getItem('essays') || '[]');
      const filtered = essays.filter(e => e.id !== essayId);
      localStorage.setItem('essays', JSON.stringify(filtered));
      showStatus('success', '随笔删除成功！');

      if (editingItem && editingItem.id === essayId) {
        setEditingItem(null);
        setEssayForm({ title: '', content: '', author: user ? user.nickname : '' });
      }
    }
  };

  const getEssays = () => {
    return JSON.parse(localStorage.getItem('essays') || '[]');
  };

  if (!user) {
    return (
      <AdminContainer>
        <div style={{ textAlign: 'center', padding: '100px 20px' }}>
          <h2>需要管理员权限</h2>
          <p>请先登录后访问管理页面</p>
        </div>
      </AdminContainer>
    );
  }

  return (
    <AdminContainer>
      <PageTitle>博客管理后台</PageTitle>

      {status.message && (
        <StatusMessage type={status.type}>
          {status.message}
        </StatusMessage>
      )}

      <AdminTabs>
        <TabButton
          active={activeTab === 'essays'}
          onClick={() => setActiveTab('essays')}
        >
          📝 随笔管理
        </TabButton>
        <TabButton
          active={activeTab === 'home'}
          onClick={() => setActiveTab('home')}
        >
          🏠 首页配置
        </TabButton>
      </AdminTabs>

      {activeTab === 'essays' && (
        <EditorSection>
          <h3>{editingItem ? '编辑随笔' : '创建新随笔'}</h3>
          <FormGroup>
            <Label>标题</Label>
            <Input
              type="text"
              value={essayForm.title}
              onChange={(e) => setEssayForm({ ...essayForm, title: e.target.value })}
              placeholder="随笔标题..."
            />
          </FormGroup>
          <FormGroup>
            <Label>内容</Label>
            <TextArea
              value={essayForm.content}
              onChange={(e) => setEssayForm({ ...essayForm, content: e.target.value })}
              placeholder="随笔内容..."
            />
          </FormGroup>
          <ButtonGroup>
            <SaveButton onClick={saveEssay}>
              {editingItem ? '更新随笔' : '发布随笔'}
            </SaveButton>
            {editingItem && (
              <DeleteButton onClick={() => {
                setEditingItem(null);
                setEssayForm({ ...essayForm, title: '', content: '' });
              }}>
                取消编辑
              </DeleteButton>
            )}
          </ButtonGroup>
        </EditorSection>
      )}

      {activeTab === 'home' && (
        <EditorSection>
          <h3>首页内容配置</h3>
          <FormGroup>
            <Label>主页标题</Label>
            <Input
              type="text"
              value={homeForm.heroTitle}
              onChange={(e) => setHomeForm({ ...homeForm, heroTitle: e.target.value })}
            />
          </FormGroup>
          <FormGroup>
            <Label>主页副标题</Label>
            <TextArea
              value={homeForm.heroSubtitle}
              onChange={(e) => setHomeForm({ ...homeForm, heroSubtitle: e.target.value })}
              style={{ minHeight: '100px' }}
            />
          </FormGroup>
          <FormGroup>
            <Label>关于我内容</Label>
            <TextArea
              value={homeForm.aboutContent}
              onChange={(e) => setHomeForm({ ...homeForm, aboutContent: e.target.value })}
            />
          </FormGroup>
          <FormGroup>
            <Label>统计数据 (用逗号分隔: 文章,访问量,评论,点赞)</Label>
            <Input
              type="text"
              value={`${homeForm.stats.posts},${homeForm.stats.views},${homeForm.stats.comments},${homeForm.stats.likes}`}
              onChange={(e) => {
                const values = e.target.value.split(',').map(v => parseInt(v.trim()) || 0);
                if (values.length === 4) {
                  setHomeForm({
                    ...homeForm,
                    stats: {
                      posts: values[0],
                      views: values[1],
                      comments: values[2],
                      likes: values[3]
                    }
                  });
                }
              }}
            />
          </FormGroup>
          <SaveButton onClick={saveHomeContent}>
            保存首页设置
          </SaveButton>
        </EditorSection>
      )}

      {activeTab === 'essays' && (
        <ContentList>
          <h3>现有随笔</h3>
          {getEssays().map(essay => (
            <ContentItem key={essay.id}>
              <ContentInfo>
                <h4>{essay.title}</h4>
                <p>作者：{essay.author} | 发布：{essay.date} | 赞：{essay.likes}</p>
              </ContentInfo>
              <ContentActions>
                <ActionButton onClick={() => loadEssayForEdit(essay.id)}>
                  编辑
                </ActionButton>
                <ActionButton className="delete" onClick={() => deleteEssay(essay.id)}>
                  删除
                </ActionButton>
              </ContentActions>
            </ContentItem>
          ))}
        </ContentList>
      )}
    </AdminContainer>
  );
}

export default Admin;