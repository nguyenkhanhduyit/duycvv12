import assert from 'node:assert/strict';
import {MODULE_GROUPS,moduleInfo,normalizeSearch,filterAdminBlogPosts} from '../../src/admin/components/moduleCatalog.js';
const ids=MODULE_GROUPS.flatMap(group=>group.items.map(([id])=>id));
const posts=[{title:'Đánh giá dịch vụ',status:'draft'},{title:'Tối ưu SEO',visible:true},{title:'Bài ẩn',visible:false}];
const cases=[
 ['18 modules including overview',()=>assert.equal(ids.length,18)],
 ['unique module identifiers',()=>assert.equal(new Set(ids).size,18)],
 ['category breadcrumb',()=>assert.equal(moduleInfo('blog-cat-example').id,'blog')],
 ['fallback breadcrumb',()=>assert.equal(moduleInfo('missing').id,'overview')],
 ['accent-insensitive search',()=>assert.equal(normalizeSearch('ĐÁNH GIÁ'),'danh gia')],
 ['blog keyword filter',()=>assert.equal(filterAdminBlogPosts(posts,'danh gia').length,1)],
 ['draft filter',()=>assert.equal(filterAdminBlogPosts(posts,'','draft').length,2)],
 ['published filter',()=>assert.equal(filterAdminBlogPosts(posts,'','published').length,1)],
];
for(const [name,run] of cases){run();console.log('PASS:',name)}
console.log(`${cases.length}/${cases.length} PASS`);
