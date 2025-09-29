import {EnvDto} from './env.dto';

export default () => process.env as unknown as EnvDto;
