import block from '../../lib';

const name: string = block('button')('icon', { active: true }, 'mix');

block.setup({ ns: '', el: '~~', mod: '--', modValue: '-' });
block.reset();

export default name;
