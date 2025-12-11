import React from 'react';

type Props = {
    defaultApiVersion: string;
    onChangeVersion: (v: string) => void;
    deprecateOlder: boolean;
    onToggleDeprecate: (v: boolean) => void;
};

const ApiVersionControl: React.FC<Props> = ({
    defaultApiVersion,
    onChangeVersion,
    deprecateOlder,
    onToggleDeprecate,
}) => {
    return (
        <div className="rounded-lg border bg-white p-5 shadow-sm h-max">
            <div className="mb-3 flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
            3
        </div>
        <h2 className="text-lg font-medium">API Version Control</h2>
            </div>

            <div className="mt-4">
                <label htmlFor="default-api-version" className="mb-1 block text-sm text-gray-600">
                    Default API Version
                </label>
                <select
                    id="default-api-version"
                    value={defaultApiVersion}
                    onChange={(e) => onChangeVersion(e.target.value)}
                    className="w-full rounded-md border p-2"
                >
                    <option value="v1">v1 (Default)</option>
                    <option value="v2">v2</option>
                    <option value="v3">v3</option>
                </select>

                <div className="mt-3 flex items-center gap-2">
                    <input
                        id="deprecate-older-versions"
                        type="checkbox"
                        checked={deprecateOlder}
                        onChange={(e) => onToggleDeprecate(e.target.checked)}
                        className="mt-1"
                    />
                    <label htmlFor="deprecate-older-versions" className="text-sm text-gray-700">
                        Deprecate Older Versions
                    </label>
                </div>
            </div>
        </div>
    );
};

export default ApiVersionControl;